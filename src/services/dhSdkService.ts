import { initWasm, LocalWallet } from '@storagehub-sdk/core';
import {
  type Bucket,
  type FileListResponse,
  MspClient,
} from '@storagehub-sdk/msp-client';

export async function createMockClient(): Promise<MspClient> {
  await initWasm();

  const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:8080';
  const client = await MspClient.connect({ baseUrl });

  const chainId = Number(process.env.CHAIN_ID || '1');
  const TEST_PK =
    '0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80';
  const wallet = LocalWallet.fromPrivateKey(TEST_PK);
  const address = await wallet.getAddress();

  const { message } = await client.getNonce(address, chainId);
  const signature = await wallet.signMessage(message);
  const verified = await client.verify(message, signature);
  client.setToken(verified.token);

  return client;
}

export async function createClient(baseUrl: string): Promise<MspClient> {
  return await MspClient.connect({ baseUrl });
}

export async function getBucketList(client: MspClient) {
  const buckets = await client.listBuckets();
  return buckets ?? [];
}

export async function getFileList(
  client: MspClient,
  bucketId: string,
  path?: string,
): Promise<FileListResponse> {
  const files = await client.getFiles(bucketId, { path });
  return files ?? [];
}

// ts-unused-exports:disable-next-line
export async function uploadFile(
  client: MspClient,
  bucketId: string,
  file: File,
): Promise<void> {
  console.log('TODO: StorageHubSDK.uploadFile()', { bucketId, file });
  return Promise.resolve();
}

export async function getBucket(
  client: MspClient,
  bucketId: string,
): Promise<Bucket> {
  const bucket = await client.getBucket(bucketId);
  return bucket;
}

export const mspService = {
  createClient,
  createMockClient,
  getBucketList,
  getFileList,
  getBucket,
  uploadFile,
} as const;
