import type { H256 } from '@polkadot/types/interfaces';
import type { FileManager } from '@storagehub-sdk/core';
import {
  type Bucket,
  type DownloadResult,
  type HealthStatus,
  MspClient,
  type UploadReceipt,
} from '@storagehub-sdk/msp-client';
import { mapFileEntryToFileInfo } from '@/services/mspService/files.mapper';
import type { DappFileOrFolder } from '@/services/mspService/types';

async function createClient(baseUrl: string): Promise<MspClient> {
  try {
    const client = await MspClient.connect({ baseUrl });
    return client;
  } catch (error) {
    console.error('Create client failed', error);
    throw error;
  }
}

async function getBucketList(client: MspClient): Promise<Bucket[]> {
  try {
    const buckets = await client.listBuckets();

    return buckets;
  } catch (error) {
    console.error('Get bucket list failed', error);
    throw error;
  }
}

async function getHealth(client: MspClient): Promise<HealthStatus> {
  try {
    const buckets = await client.getHealth();

    return buckets;
  } catch (error) {
    console.error('Get health failed', error);
    throw error;
  }
}

async function getFileList(
  client: MspClient,
  bucketId: string,
  path?: string,
): Promise<DappFileOrFolder[]> {
  try {
    const pathParam = path ?? '/';
    const result = await client.getFiles(bucketId, { path: pathParam });
    const mappedFiles = mapFileEntryToFileInfo(result);

    return mappedFiles;
  } catch (error) {
    console.error('Get files failed', error);
    console.log('getFileList params = ', {
      bucketId,
      path,
    });
    throw error;
  }
}

async function uploadFile({
  client,
  bucketId,
  fileKey,
  address,
  fileLocation,
  fileManager,
}: {
  client: MspClient;
  bucketId: string;
  fileKey: H256;
  address: string;
  fileLocation: string;
  fileManager: FileManager;
}): Promise<UploadReceipt> {
  try {
    const uploadResponse = await client?.uploadFile(
      bucketId,
      fileKey.toHex(),
      await fileManager.getFileBlob(),
      address,
      fileLocation,
    );

    return uploadResponse;
  } catch (error) {
    console.error('Upload file failed', error);
    console.log('uploadFile params = ', {
      bucketId,
      fileKey,
      fileManager,
      address,
      fileLocation,
    });
    throw error;
  }
}

async function downloadByKey({
  client,
  fileKey,
}: {
  client: MspClient;
  fileKey: string;
}): Promise<DownloadResult> {
  try {
    const uploadResponse = await client?.downloadByKey(fileKey);

    return uploadResponse;
  } catch (error) {
    console.error('Download file failed', error);
    console.log('downloadByKey params = ', {
      fileKey,
    });
    throw error;
  }
}

async function getBucket(client: MspClient, bucketId: string): Promise<Bucket> {
  try {
    const bucket = await client.getBucket(bucketId);
    return bucket;
  } catch (error) {
    console.error('Get bucket failed', error);
    throw error;
  }
}

async function getNonce(client: MspClient, address: string, chainId: number) {
  try {
    const nonce = await client.getNonce(address, chainId);
    return nonce;
  } catch (error) {
    console.error('Get nonce failed', error);
    throw error;
  }
}

async function verifySignature(
  client: MspClient,
  message: string,
  signature: string,
) {
  try {
    const token = await client.verify(message, signature);
    return token;
  } catch (error) {
    console.error('Verify signature failed', error);
    throw error;
  }
}

async function getInfo(client: MspClient) {
  try {
    const info = await client.getInfo();
    return info;
  } catch (error) {
    console.error('Get info failed', error);
    throw error;
  }
}

export const mspService = {
  createClient,
  getHealth,
  getBucketList,
  getFileList,
  getBucket,
  uploadFile,
  downloadByKey,
  getNonce,
  verifySignature,
  getInfo,
} as const;
