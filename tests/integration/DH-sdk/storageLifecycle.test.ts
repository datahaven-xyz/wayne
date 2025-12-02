import { Readable } from 'node:stream';
import { setTimeout as delay } from 'node:timers/promises';
import { FileManager, initWasm, ReplicationLevel } from '@storagehub-sdk/core';
import type { MspClient } from '@storagehub-sdk/msp-client';
import { authenticateMspClient } from 'tests/integration/utils/sdk.utils';
import type { Address, Hash, PublicClient } from 'viem';
import { beforeAll, describe, expect, it } from 'vitest';
import { getChainConfig } from '@/config/chains.config';
import { ChainKey } from '@/config/config.constants';
import { mspService } from '@/services/mspService';
import type { DappBucket, DappFileInfo } from '@/services/mspService/types';
import {
  type StorageHubClientType,
  storageHubService,
} from '@/services/storageHubService';
import { createBucketIdH256, createOwner } from '@/utils/polkadotTypes';

const TEST_CHAIN_KEYS: ChainKey[] = [ChainKey.STAGENET, ChainKey.TESTNET];
const TEST_TIMEOUT_MS = 600_000;
const POLL_TIMEOUT_MS = 180_000;
const POLL_INTERVAL_MS = 5_000;

describe('Storage Asset Lifecycle', () => {
  beforeAll(async () => {
    await initWasm();
  });

  it.each(TEST_CHAIN_KEYS)(
    'should complete the lifecycle on %s',
    async (chainKey) => {
      const chainConfig = getChainConfig(chainKey);
      const { mspClient, address, walletClient, publicClient } =
        await authenticateMspClient(chainConfig);

      const storageHubClient = storageHubService.createClient(
        chainConfig,
        walletClient,
      );
      expect(storageHubClient).toBeDefined();

      const bucketName = createBucketName(chainKey);
      const fileLocation = `${bucketName}/lifecycle-${Date.now()}.txt`;
      const { buffer, fileManager } = createInMemoryFile(
        `dh-lifecycle-${chainKey}-${new Date().toISOString()}`,
      );
      const fileSize = BigInt(buffer.length);

      const valuePropositions =
        await mspService.getValuePropositions(mspClient);
      const valuePropId = valuePropositions[0]?.id as Address | undefined;
      if (!valuePropId) {
        throw new Error('Value proposition not available for lifecycle test');
      }

      const info = await mspService.getInfo(mspClient);
      const peerIds = extractPeerIds(info.multiaddresses);
      expect(peerIds.length).toBeGreaterThan(0);

      let bucketId: string | undefined;
      let fileInfo: DappFileInfo | undefined;

      try {
        const createBucketHash = await storageHubService.createBucket(
          storageHubClient,
          bucketName,
          chainConfig.mspId,
          false,
          valuePropId,
        );
        expect(createBucketHash).toBeDefined();

        await waitForReceipt(
          publicClient,
          createBucketHash as Hash,
          'create bucket',
        );

        const bucket = await waitForBucketByName(
          mspClient,
          bucketName,
          chainKey,
        );
        bucketId = bucket.bucketId;

        const fingerprint = await fileManager.getFingerprint();
        const owner = createOwner(address as Address);
        const bucketIdH256 = createBucketIdH256(bucketId);
        const fileKey = await fileManager.computeFileKey(
          owner,
          bucketIdH256,
          fileLocation,
        );

        const storageRequestHash = await storageHubService.issueStorageRequest({
          client: storageHubClient,
          mspId: chainConfig.mspId,
          bucketId,
          fileLocation,
          fingerprint: fingerprint.toHex() as Address,
          fileSize,
          peerIds,
          replicationLevel: ReplicationLevel.Custom,
          replicas: 1,
        });
        expect(storageRequestHash).toBeDefined();

        await waitForReceipt(
          publicClient,
          storageRequestHash as Hash,
          'storage request',
        );

        const uploadReceipt = await mspService.uploadFile({
          client: mspClient,
          bucketId,
          fileKey,
          address,
          fileLocation,
          fileManager,
        });
        expect(uploadReceipt.fileKey).toBeDefined();

        fileInfo = await waitForFileInfo(
          mspClient,
          bucketId,
          uploadReceipt.fileKey,
          chainKey,
        );
        expect(fileInfo.size).toBe(buffer.length);

        const downloadResult = await mspService.downloadByKey(
          mspClient,
          uploadReceipt.fileKey,
        );
        const downloadedBuffer = await readReadableStream(
          downloadResult.stream,
        );
        expect(downloadedBuffer.length).toBe(buffer.length);
        expect(Buffer.compare(downloadedBuffer, buffer)).toBe(0);

        const deleteFileHash = await storageHubService.deleteFile(
          storageHubClient,
          fileInfo,
        );
        expect(deleteFileHash).toBeDefined();

        await waitForReceipt(
          publicClient,
          deleteFileHash as Hash,
          'delete file',
        );

        await waitForCondition(
          async () =>
            !(await fileExists(mspClient, bucketId!, uploadReceipt.fileKey)),
          {
            timeoutMessage: `File deletion not reflected on ${chainKey}`,
          },
        );
        fileInfo = undefined;

        const deleteBucketHash = await storageHubService.deleteBucket(
          storageHubClient,
          bucketId,
        );
        expect(deleteBucketHash).toBeDefined();

        await waitForReceipt(
          publicClient,
          deleteBucketHash as Hash,
          'delete bucket',
        );

        await waitForCondition(
          async () => !(await bucketExists(mspClient, bucketId!)),
          {
            timeoutMessage: `Bucket deletion not reflected on ${chainKey}`,
          },
        );
        bucketId = undefined;
      } finally {
        if (fileInfo) {
          await cleanupFile(storageHubClient, publicClient, fileInfo);
        }
        if (bucketId) {
          await cleanupBucket(storageHubClient, publicClient, bucketId);
        }
      }
    },
    TEST_TIMEOUT_MS,
  );
});

function createBucketName(chainKey: ChainKey): string {
  return `dh-lifecycle-${String(chainKey).toLowerCase()}-${Date.now()}`;
}

function createInMemoryFile(content: string): {
  buffer: Buffer;
  fileManager: FileManager;
} {
  const buffer = Buffer.from(content, 'utf-8');

  return {
    buffer,
    fileManager: new FileManager({
      size: buffer.length,
      stream: () => bufferToReadableStream(buffer),
    }),
  };
}

function bufferToReadableStream(buffer: Buffer): ReadableStream<Uint8Array> {
  const nodeStream = Readable.from([buffer]);
  return Readable.toWeb(nodeStream) as unknown as ReadableStream<Uint8Array>;
}

function extractPeerIds(multiaddresses: string[]): string[] {
  return multiaddresses
    .map((multiaddress) => multiaddress.split('/').pop())
    .filter((peerId): peerId is string => Boolean(peerId));
}

async function waitForReceipt(
  client: PublicClient,
  hash: Hash,
  label: string,
): Promise<void> {
  const receipt = await client.waitForTransactionReceipt({ hash });
  if (receipt.status !== 'success') {
    throw new Error(
      `Transaction for ${label} failed with status ${receipt.status}`,
    );
  }
}

type WaitOptions = {
  timeoutMs?: number;
  intervalMs?: number;
  timeoutMessage?: string;
};

async function waitForResult<T>(
  callback: () => Promise<T | undefined>,
  options?: WaitOptions,
): Promise<T> {
  const { timeoutMs = POLL_TIMEOUT_MS, intervalMs = POLL_INTERVAL_MS } =
    options ?? {};
  const timeoutMessage = options?.timeoutMessage ?? 'Timed out while waiting';
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    const result = await callback();
    if (result) {
      return result;
    }
    await delay(intervalMs);
  }

  throw new Error(timeoutMessage);
}

async function waitForCondition(
  predicate: () => Promise<boolean>,
  options?: WaitOptions,
): Promise<void> {
  await waitForResult(async () => {
    return (await predicate()) ? true : undefined;
  }, options);
}

async function waitForBucketByName(
  mspClient: MspClient,
  bucketName: string,
  chainKey: ChainKey,
): Promise<DappBucket> {
  return await waitForResult(
    async () => {
      const buckets = await mspService.getBucketList(mspClient);
      return buckets.find((bucket) => bucket.name === bucketName);
    },
    {
      timeoutMessage: `Bucket ${bucketName} not visible on ${chainKey}`,
    },
  );
}

async function bucketExists(
  mspClient: MspClient,
  bucketId: string,
): Promise<boolean> {
  const buckets = await mspService.getBucketList(mspClient);
  return buckets.some((bucket) => bucket.bucketId === bucketId);
}

async function waitForFileInfo(
  mspClient: MspClient,
  bucketId: string,
  fileKey: string,
  chainKey: ChainKey,
): Promise<DappFileInfo> {
  return await waitForResult(
    async () => {
      try {
        return await mspService.getFileInfo(mspClient, bucketId, fileKey);
      } catch {
        return undefined;
      }
    },
    {
      timeoutMessage: `File info for ${fileKey} not available on ${chainKey}`,
    },
  );
}

async function fileExists(
  mspClient: MspClient,
  bucketId: string,
  fileKey: string,
): Promise<boolean> {
  try {
    await mspService.getFileInfo(mspClient, bucketId, fileKey);
    return true;
  } catch {
    return false;
  }
}

async function readReadableStream(
  stream: ReadableStream<Uint8Array>,
): Promise<Buffer> {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];

  try {
    // eslint-disable-next-line no-constant-condition
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      if (value) {
        chunks.push(value);
      }
    }
  } finally {
    reader.releaseLock();
  }

  return Buffer.concat(chunks.map((chunk) => Buffer.from(chunk)));
}

async function cleanupFile(
  storageHubClient: StorageHubClientType,
  publicClient: PublicClient,
  fileInfo: DappFileInfo,
): Promise<void> {
  try {
    const hash = await storageHubService.deleteFile(storageHubClient, fileInfo);
    if (hash) {
      await waitForReceipt(publicClient, hash as Hash, 'cleanup file');
    }
  } catch (error) {
    console.warn('Cleanup file failed', error);
  }
}

async function cleanupBucket(
  storageHubClient: StorageHubClientType,
  publicClient: PublicClient,
  bucketId: string,
): Promise<void> {
  try {
    const hash = await storageHubService.deleteBucket(
      storageHubClient,
      bucketId,
    );
    if (hash) {
      await waitForReceipt(publicClient, hash as Hash, 'cleanup bucket');
    }
  } catch (error) {
    console.warn('Cleanup bucket failed', error);
  }
}
