'use client';

import { MspClient } from '@storagehub-sdk/msp-client';

const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:8080';

export const getBucketList = async () => {
  const client = await MspClient.connect({ baseUrl });

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ dhSdkService.ts:9 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* client = ');
  console.log(client);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );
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
