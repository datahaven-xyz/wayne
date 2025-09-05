import { initWasm, LocalWallet } from '@storagehub-sdk/core';
import { type Bucket, MspClient } from '@storagehub-sdk/msp-client';

export const getBucketList = async () => {
  const client = await authenticate();
  const buckets = await client.listBuckets();
  console.log('Buckets:', buckets);

  console.log('TODO: StorageHubSDK.listBuckets()');

  return Promise.resolve(buckets ?? []); // empty by design
};

// ts-unused-exports:disable-next-line
export const getFileList = async (bucketId: string) => {
  const client = await authenticate();

  const files = await client.getFiles(bucketId);

  console.log('TODO: StorageHubSDK.listBuckets()');

  return Promise.resolve(files ?? []); // empty by design
};

// ts-unused-exports:disable-next-line
export const uploadFile = async (
  bucketId: string,
  file: File,
): Promise<void> => {
  console.log('TODO: StorageHubSDK.uploadFile()', { bucketId, file });
  return Promise.resolve();
};

export const getBucket = async (bucketId: string): Promise<Bucket> => {
  const client = await authenticate();
  const bucket = await client.getBucket(bucketId);

  return bucket;
};

const authenticate = async () => {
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
};
