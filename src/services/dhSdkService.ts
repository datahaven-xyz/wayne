import { MspClient } from '@storagehub-sdk/msp-client';

export const getBucketList = async () => {
  console.log('TODO: StorageHubSDK.listBuckets()');
  return Promise.resolve([]); // empty by design
};

// ts-unused-exports:disable-next-line
export const getFileList = async (bucketId: string) => {
  console.log('TODO: StorageHubSDK.listFiles(bucketId)', { bucketId });
  return Promise.resolve([]); // empty by design
};

// ts-unused-exports:disable-next-line
export const uploadFile = async (
  bucketId: string,
  file: File,
): Promise<void> => {
  console.log('TODO: StorageHubSDK.uploadFile()', { bucketId, file });
  return Promise.resolve();
};

export const getNonce = async (address: string, chainId: number) => {
  const client = await MspClient.connect({ baseUrl: 'http://127.0.0.1:8080' });
  const result = await client.getNonce(address, chainId);
  return result;
};
