import { createReadStream, readFileSync } from 'node:fs';
import { Readable } from 'node:stream';
import type { H256 } from '@polkadot/types/interfaces';
import { FileManager, ReplicationLevel } from '@storagehub-sdk/core';
import { MspClient, type Session } from '@storagehub-sdk/msp-client';
import { readSeed } from 'tests/common.utils';
import type { Address } from 'viem';
import { createPublicClient, createWalletClient, http } from 'viem';
import { mnemonicToAccount } from 'viem/accounts';
import type { ChainConfig } from '@/config/config.interfaces';
import { mspService } from '@/services/mspService';
import type {
  DappBucket,
  DappDownloadResult,
  DappFileOrFolder,
} from '@/services/mspService/types';
import { storageHubService } from '@/services/storageHubService';
import { createViemChain } from '@/utils/createChain';
import { getPolkadotApi } from '@/utils/polkadot';
import { createBucketIdH256, createOwner } from '@/utils/polkadotTypes';

export async function authenticateMspClient(chainConfig: ChainConfig) {
  const mnemonic = readSeed();
  const chain = createViemChain(chainConfig);
  const account = mnemonicToAccount(mnemonic);
  const address = account.address as string;
  const walletClient = createWalletClient({
    account,
    chain,
    transport: http(chainConfig.http),
  });

  const publicClient = createPublicClient({
    chain,
    transport: http(chainConfig.http),
  });

  const authClient = await MspClient.connect(
    { baseUrl: chainConfig.mspUrl },
    async () => undefined,
  );

  const session = await authClient.auth.SIWE(
    walletClient,
    'localhost',
    'http://localhost:3002',
  );
  const sessionProvider = async (): Promise<Session> => session;

  const mspClient = await MspClient.connect(
    { baseUrl: chainConfig.mspUrl },
    sessionProvider,
  );

  return { mspClient, address, walletClient, publicClient };
}

export async function getClients(chainConfig: ChainConfig) {
  const { mspClient, address, walletClient, publicClient } =
    await authenticateMspClient(chainConfig);

  const storageHubClient = storageHubService.createClient(
    chainConfig,
    walletClient,
  );
  return { mspClient, address, walletClient, publicClient, storageHubClient };
}

export function createInMemoryFile(filePath: string) {
  const buffer = readFileSync(filePath);
  const nodeStream = createReadStream(filePath);
  const webStream = Readable.toWeb(
    nodeStream,
  ) as unknown as ReadableStream<Uint8Array>;

  return {
    buffer,
    fileManager: new FileManager({
      size: buffer.length,
      stream: () => webStream,
    }),
  };
}

interface GetFileDetailsParams {
  filePath: string;
  address: Address;
  bucketId: string;
  fileLocation: string;
}

interface GetFileDetailsResult {
  fileManager: FileManager;
  owner: ReturnType<typeof createOwner>;
  bucketIdH256: H256;
  fileKey: H256;
}

export async function getFileDetails({
  filePath,
  address,
  bucketId,
  fileLocation,
}: GetFileDetailsParams): Promise<GetFileDetailsResult> {
  // 1. Create file manager
  const { fileManager } = createInMemoryFile(filePath);

  // 2. Create owner from address
  const owner = createOwner(address);

  // 3. Create bucketIdH256 from bucketId
  const bucketIdH256 = createBucketIdH256(bucketId);

  // 4. Compute fileKey using fileManager.computeFileKey
  const fileKey = await fileManager.computeFileKey(
    owner,
    bucketIdH256,
    fileLocation,
  );

  return {
    fileManager,
    owner,
    bucketIdH256,
    fileKey,
  };
}

interface WaitForResourceParams<TItem> {
  getItems: () => Promise<TItem[]>;
  isMatch: (item: TItem) => boolean;
  shouldExist: boolean;
  timeoutMs?: number;
  intervalMs?: number;
  description?: string;
}

function waitForResource<TItem>({
  getItems,
  isMatch,
  shouldExist,
  timeoutMs = 30000,
  intervalMs = 1000,
  description,
}: WaitForResourceParams<TItem>): Promise<TItem | undefined> {
  const resourceDescription = description ?? 'resource';

  return new Promise((resolve, reject) => {
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const timeoutId = setTimeout(() => {
      if (intervalId) {
        clearInterval(intervalId);
      }
      const action = shouldExist ? 'appear' : 'be removed';
      reject(
        new Error(
          `${resourceDescription} did not ${action} within ${String(timeoutMs)}ms`,
        ),
      );
    }, timeoutMs);

    intervalId = setInterval(async () => {
      try {
        const items = await getItems();
        const match = items.find(isMatch);
        const conditionMet = shouldExist ? Boolean(match) : !match;

        if (conditionMet) {
          clearInterval(intervalId as ReturnType<typeof setInterval>);
          clearTimeout(timeoutId);
          resolve(match);
        }
      } catch (error) {
        if (intervalId) {
          clearInterval(intervalId);
        }
        clearTimeout(timeoutId);
        reject(error);
      }
    }, intervalMs);
  });
}

export function waitForBucket(
  bucketName: string,
  client: MspClient,
  timeoutMs = 30000,
): Promise<DappBucket> {
  return waitForResource<DappBucket>({
    getItems: () => mspService.getBucketList(client),
    isMatch: (bucket) => bucket.name === bucketName,
    shouldExist: true,
    timeoutMs,
    description: `Bucket "${bucketName}"`,
  }) as Promise<DappBucket>;
}

export function waitForBucketDeleted(
  bucketName: string,
  client: MspClient,
  timeoutMs = 30000,
): Promise<void> {
  return waitForResource<DappBucket>({
    getItems: () => mspService.getBucketList(client),
    isMatch: (bucket) => bucket.name === bucketName,
    shouldExist: false,
    timeoutMs,
    description: `Bucket "${bucketName}"`,
  }).then(() => undefined);
}

export function waitForFileInBucket(
  bucketId: string,
  fileName: string,
  client: MspClient,
  path?: string,
  timeoutMs = 30000,
): Promise<DappFileOrFolder> {
  return waitForResource<DappFileOrFolder>({
    getItems: () => mspService.getFileList(client, bucketId, path),
    isMatch: (item) => item.type === 'file' && item.name === fileName,
    shouldExist: true,
    timeoutMs,
    description: `File "${fileName}" in bucket "${bucketId}"`,
  }) as Promise<DappFileOrFolder>;
}

export function waitForFileDeletedFromBucket(
  bucketId: string,
  fileName: string,
  client: MspClient,
  path?: string,
  timeoutMs = 30000,
): Promise<void> {
  return waitForResource<DappFileOrFolder>({
    getItems: () => mspService.getFileList(client, bucketId, path),
    isMatch: (item) => item.type === 'file' && item.name === fileName,
    shouldExist: false,
    timeoutMs,
    description: `File "${fileName}" in bucket "${bucketId}"`,
  }).then(() => undefined);
}

export async function readStreamBytes(
  file: DappDownloadResult,
): Promise<{ totalBytes: number }> {
  const reader = file.stream.getReader();
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        break;
      }

      if (value) {
        totalBytes += value.length;
      }
    }

    return { totalBytes };
  } catch (error) {
    console.error('❌ Error while reading stream: ', error);
    reader.releaseLock();
    throw error;
  }
}

interface UploadFileToBucketParams {
  filePath: string;
  bucketId: string;
  fileLocation: string;
  address: string;
  mspClient: MspClient;
  storageHubClient: Awaited<ReturnType<typeof getClients>>['storageHubClient'];
  chainConfig: ChainConfig;
  replicas?: number;
  replicationLevel?: ReplicationLevel;
  timeoutMs?: number;
}

interface UploadFileToBucketResult {
  fileKey: string;
  fileSize: number;
  fingerprint: string;
}

export async function uploadFileToBucket({
  filePath,
  bucketId,
  fileLocation,
  address,
  mspClient,
  storageHubClient,
  chainConfig,
  replicas = 1,
  replicationLevel = ReplicationLevel.Custom,
}: UploadFileToBucketParams): Promise<UploadFileToBucketResult> {
  const polkadotApi = await getPolkadotApi(chainConfig.ws);

  // 1. Get file details (fileManager, owner, bucketIdH256, fileKey)
  const { fileManager, fileKey: fileKeyH256 } = await getFileDetails({
    filePath,
    address: address as `0x${string}`,
    bucketId,
    fileLocation,
  });

  // 2. Get file metadata
  const fingerprint = await fileManager.getFingerprint();
  const fingerprintHex = fingerprint?.toHex();

  const fileSize = await fileManager.getFileSize();

  if (!fingerprintHex) {
    throw new Error('Failed to get file fingerprint');
  }

  // 3. Get peer IDs
  const peerIDs = await mspService.getPeerIDs(mspClient);

  // 4. check if StorageRequest already exist
  const existingStorageRequest =
    await polkadotApi?.query.fileSystem.storageRequests(fileKeyH256);

  // ! TODO:
  // NEED TO MOVE AOUT STORAGE REQUEST LOGIC TO A SEPARATE FUNCTION
  // if request exist the skip
  // ADD WAIT FOR TX IN STORAGE REQUEST

  // 5. Issue storage request
  const storageRequestHash = await storageHubService.issueStorageRequest({
    client: storageHubClient,
    mspId: chainConfig.mspId,
    bucketId,
    fileLocation,
    fingerprint: fingerprintHex,
    fileSize: BigInt(fileSize),
    peerIds: peerIDs,
    replicas,
    replicationLevel,
  });

  if (!storageRequestHash) {
    throw new Error('Failed to issue storage request');
  }

  // 6. Upload the file using the computed fileKey
  await mspService.uploadFile({
    client: mspClient,
    bucketId,
    fileKey: fileKeyH256,
    fileManager,
    address,
    fileLocation,
  });

  // Return the fileKey as hex string (for consistency with how it's used elsewhere)
  return {
    fileKey: fileKeyH256.toHex(),
    fileSize,
    fingerprint: fingerprintHex,
  };
}
