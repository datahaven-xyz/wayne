import { createReadStream, readFileSync } from 'node:fs';
import { Readable } from 'node:stream';
import type { H256 } from '@polkadot/types/interfaces';
import { FileManager, ReplicationLevel } from '@storagehub-sdk/core';
import { MspClient, type Session } from '@storagehub-sdk/msp-client';
import { readSeed } from 'tests/common.utils';
import type { Address, PublicClient } from 'viem';
import { createPublicClient, createWalletClient, http } from 'viem';
import { mnemonicToAccount } from 'viem/accounts';
import type { ChainKey } from '@/config/config.constants';
import type { ChainConfig } from '@/config/config.interfaces';
import { MspService } from '@/services/mspService';
import type {
  DappBucket,
  DappDownloadResult,
  DappFile,
  DappFileOrFolder,
} from '@/services/mspService/types';
import { readyFileStatus } from '@/services/mspService/types';
import {
  type StorageHubClientType,
  storageHubService,
} from '@/services/storageHubService';
import { createViemChain } from '@/utils/createChain';
import { getPolkadotApi } from '@/utils/polkadot';
import { createBucketIdH256, createOwner } from '@/utils/polkadotTypes';

interface GasOverrides {
  gas?: bigint;
  maxFeePerGas?: bigint;
  maxPriorityFeePerGas?: bigint;
}

function createMspService(client: MspClient): MspService {
  return new MspService(client);
}

/** Default timeout for MSP client operations (10 minutes for large file uploads) */
const DEFAULT_MSP_TIMEOUT_MS = 10 * 60 * 1000;

interface AuthenticateMspClientOptions {
  timeoutMs?: number;
}

export async function authenticateMspClient(
  chainConfig: ChainConfig,
  options?: AuthenticateMspClientOptions,
) {
  const timeoutMs = options?.timeoutMs ?? DEFAULT_MSP_TIMEOUT_MS;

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
    { baseUrl: chainConfig.mspUrl, timeoutMs },
    async () => undefined,
  );

  const session = await authClient.auth.SIWE(
    walletClient,
    'localhost',
    'http://localhost:3002',
  );
  const sessionProvider = async (): Promise<Session> => session;

  const mspClient = await MspClient.connect(
    { baseUrl: chainConfig.mspUrl, timeoutMs },
    sessionProvider,
  );

  return { mspClient, address, walletClient, publicClient };
}

interface FileUploadContext {
  fileManager: FileManager;
  fileKey: H256;
  fileSize: number;
  fingerprintHex: string;
}

interface PrepareFileUploadContextParams {
  filePath: string;
  bucketId: string;
  fileLocation: string;
  address: string;
}

export async function prepareFileUploadContext({
  filePath,
  bucketId,
  fileLocation,
  address,
}: PrepareFileUploadContextParams): Promise<FileUploadContext> {
  const {
    fileManager,
    fileKey: fileKeyH256,
    fileSize,
  } = await getFileDetails({
    filePath,
    address: address as `0x${string}`,
    bucketId,
    fileLocation,
  });

  const fingerprint = await fileManager.getFingerprint();
  const fingerprintHex = fingerprint?.toHex();

  if (!fingerprintHex) {
    throw new Error('Failed to get file fingerprint');
  }

  if (fileSize <= 0) {
    throw new Error(`Invalid file size computed for ${fileLocation}`);
  }

  return {
    fileManager,
    fileKey: fileKeyH256,
    fileSize,
    fingerprintHex,
  };
}

interface GetClientsOptions {
  timeoutMs?: number;
}

export async function getClients(
  chainConfig: ChainConfig,
  options?: GetClientsOptions,
) {
  const { mspClient, address, walletClient, publicClient } =
    await authenticateMspClient(chainConfig, options);

  const storageHubClient = storageHubService.createClient(
    chainConfig,
    walletClient,
  );
  return { mspClient, address, walletClient, publicClient, storageHubClient };
}

// ts-unused-exports:disable-next-line
export function createInMemoryFile(filePath: string) {
  const buffer = readFileSync(filePath);
  console.log('createInMemoryFile', filePath);
  console.log('buffer.length', buffer.length);

  return {
    buffer,
    fileSize: buffer.length,
    fileManager: new FileManager({
      size: buffer.length,
      // Return a fresh stream on every call to avoid exhausted streams
      stream: () =>
        Readable.toWeb(
          createReadStream(filePath),
        ) as unknown as ReadableStream<Uint8Array>,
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
  fileSize: number;
  owner: ReturnType<typeof createOwner>;
  bucketIdH256: H256;
  fileKey: H256;
}

// ts-unused-exports:disable-next-line
export async function getFileDetails({
  filePath,
  address,
  bucketId,
  fileLocation,
}: GetFileDetailsParams): Promise<GetFileDetailsResult> {
  // 1. Create file manager
  const { fileManager, fileSize } = createInMemoryFile(filePath);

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
    fileSize,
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
  chainKey: ChainKey;
}

function waitForResource<TItem>({
  getItems,
  isMatch,
  shouldExist,
  timeoutMs = 30000,
  intervalMs = 1000,
  description,
  chainKey,
}: WaitForResourceParams<TItem>): Promise<TItem | undefined> {
  const resourceDescription = description ?? 'resource';
  let attempt = 0;
  const action = shouldExist ? 'appear' : 'disappear';
  const startTime = Date.now();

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
      attempt += 1;
      const elapsedSeconds = ((Date.now() - startTime) / 1000).toFixed(2);
      console.log(
        `[waitForResource] [${chainKey.toUpperCase()}] waiting for ${resourceDescription} to ${action} (attempt ${String(
          attempt,
        )}, elapsed: ${elapsedSeconds}s)`,
      );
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

interface WaitForBucketParams {
  bucketName: string;
  client: MspClient;
  chainKey: ChainKey;
  timeoutMs?: number;
}

export function waitForBucket({
  bucketName,
  client,
  chainKey,
  timeoutMs = 30000,
}: WaitForBucketParams): Promise<DappBucket> {
  const service = createMspService(client);
  return waitForResource<DappBucket>({
    getItems: () => service.listBuckets(),
    isMatch: (bucket) => bucket.name === bucketName,
    shouldExist: true,
    timeoutMs,
    description: `Bucket "${bucketName}"`,
    chainKey,
  }) as Promise<DappBucket>;
}

interface WaitForBucketDeletedParams {
  bucketName: string;
  client: MspClient;
  chainKey: ChainKey;
  timeoutMs?: number;
}

export function waitForBucketDeleted({
  bucketName,
  client,
  chainKey,
  timeoutMs = 30000,
}: WaitForBucketDeletedParams): Promise<void> {
  const service = createMspService(client);
  return waitForResource<DappBucket>({
    getItems: () => service.listBuckets(),
    isMatch: (bucket) => bucket.name === bucketName,
    shouldExist: false,
    timeoutMs,
    description: `Bucket "${bucketName}"`,
    chainKey,
  }).then(() => undefined);
}

interface WaitForFileInBucketParams {
  bucketId: string;
  fileName: string;
  client: MspClient;
  chainKey: ChainKey;
  path?: string;
  timeoutMs?: number;
}

export function waitForFileInBucket({
  bucketId,
  fileName,
  client,
  chainKey,
  path,
  timeoutMs = 30000,
}: WaitForFileInBucketParams): Promise<DappFileOrFolder> {
  const service = createMspService(client);
  return waitForResource<DappFileOrFolder>({
    getItems: () => service.getFileList(bucketId, path),
    isMatch: (item) => item.type === 'file' && item.name === fileName,
    shouldExist: true,
    timeoutMs,
    description: `File "${fileName}" in bucket "${bucketId}"`,
    chainKey,
  }) as Promise<DappFileOrFolder>;
}

interface WaitForFileReadyParams {
  bucketId: string;
  fileName: string;
  client: MspClient;
  chainKey: ChainKey;
  path?: string;
  timeoutMs?: number;
}

export function waitForFileReady({
  bucketId,
  fileName,
  client,
  chainKey,
  path,
  timeoutMs = 30000,
}: WaitForFileReadyParams): Promise<DappFile> {
  const service = createMspService(client);
  return waitForResource<DappFileOrFolder>({
    getItems: () => service.getFileList(bucketId, path),
    isMatch: (item) =>
      item.type === 'file' &&
      item.name === fileName &&
      item.status === readyFileStatus,
    shouldExist: true,
    timeoutMs,
    description: `File "${fileName}" ready in bucket "${bucketId}"`,
    chainKey,
  }) as Promise<DappFile>;
}

interface WaitForFileDeletedFromBucketParams {
  bucketId: string;
  fileName: string;
  client: MspClient;
  chainKey: ChainKey;
  path?: string;
  timeoutMs?: number;
}

export function waitForFileDeletedFromBucket({
  bucketId,
  fileName,
  client,
  chainKey,
  path,
  timeoutMs = 30000,
}: WaitForFileDeletedFromBucketParams): Promise<void> {
  const service = createMspService(client);
  return waitForResource<DappFileOrFolder>({
    getItems: () => service.getFileList(bucketId, path),
    isMatch: (item) => item.type === 'file' && item.name === fileName,
    shouldExist: false,
    timeoutMs,
    description: `File "${fileName}" in bucket "${bucketId}"`,
    chainKey,
  }).then(() => undefined);
}

interface DeleteFileIfExistsParams {
  mspClient: MspClient;
  storageHubClient: StorageHubClientType;
  bucketId: string;
  fileName: string;
  chainKey: ChainKey;
  timeoutMs?: number;
  gasOverrides?: GasOverrides;
}

export async function deleteFileIfExists({
  mspClient,
  storageHubClient,
  bucketId,
  fileName,
  chainKey,
  timeoutMs = 30000,
  gasOverrides,
}: DeleteFileIfExistsParams): Promise<void> {
  const service = createMspService(mspClient);
  const items: DappFileOrFolder[] = await service.getFileList(bucketId);
  const existingFile = items.find(
    (item: DappFileOrFolder) => item.type === 'file' && item.name === fileName,
  );

  if (!existingFile || existingFile.type !== 'file') {
    return;
  }

  const fileInfo = await service.getFileInfo(bucketId, existingFile.fileKey);

  await storageHubService.deleteFile(storageHubClient, fileInfo, gasOverrides);
  await waitForFileDeletedFromBucket({
    bucketId,
    fileName,
    client: mspClient,
    chainKey,
    timeoutMs,
  });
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

interface EnsureStorageRequestExistsParams {
  chainConfig: ChainConfig;
  storageHubClient: StorageHubClientType;
  mspClient: MspClient;
  publicClient: PublicClient;
  bucketId: string;
  fileLocation: string;
  fileKey: H256;
  fingerprintHex: string;
  fileSize: number;
  replicas?: number;
  replicationLevel?: ReplicationLevel;
  txTimeoutMs?: number;
  gasOverrides?: GasOverrides;
}

interface EnsureStorageRequestExistsResult {
  storageRequestExists: boolean;
  txHash?: `0x${string}`;
}

export async function ensureStorageRequestExists({
  chainConfig,
  storageHubClient,
  mspClient,
  publicClient,
  bucketId,
  fileLocation,
  fileKey,
  fingerprintHex,
  fileSize,
  replicas = 1,
  replicationLevel = ReplicationLevel.Custom,
  txTimeoutMs = 45000,
  gasOverrides,
}: EnsureStorageRequestExistsParams): Promise<EnsureStorageRequestExistsResult> {
  const polkadotApi = await getPolkadotApi(chainConfig.ws);

  if (!polkadotApi) {
    throw new Error('Failed to initialize Polkadot API');
  }

  const existingStorageRequest =
    await polkadotApi.query.fileSystem.storageRequests(fileKey);
  const alreadyExists =
    existingStorageRequest && !existingStorageRequest.isEmpty;

  if (alreadyExists) {
    return { storageRequestExists: true };
  }

  const service = createMspService(mspClient);
  const peerIDs = await service.getPeerIDs();

  const txHash = await storageHubService.issueStorageRequest({
    client: storageHubClient,
    mspId: chainConfig.mspId,
    bucketId,
    fileLocation,
    fingerprint: fingerprintHex as Address,
    fileSize: BigInt(fileSize),
    peerIds: peerIDs,
    replicas,
    replicationLevel,
    gasOverrides,
  });

  if (!txHash) {
    throw new Error('Failed to issue storage request');
  }

  await publicClient.waitForTransactionReceipt({
    hash: txHash,
    timeout: txTimeoutMs,
  });

  const storageRequestAfterTx =
    await polkadotApi.query.fileSystem.storageRequests(fileKey);
  const existsAfterTx = storageRequestAfterTx && !storageRequestAfterTx.isEmpty;

  if (!existsAfterTx) {
    throw new Error('Storage request not found after transaction confirmation');
  }

  return { storageRequestExists: false, txHash };
}
