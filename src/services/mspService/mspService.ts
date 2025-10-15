import type { H256 } from '@polkadot/types/interfaces';
import type { FileManager } from '@storagehub-sdk/core';
import { MspClient } from '@storagehub-sdk/msp-client';
import { mapNonce, mapVerify } from '@/services/mspService/mappers/auth.mapper';
import {
  mapBucket,
  mapBuckets,
} from '@/services/mspService/mappers/bucket.mapper';
import { mapDownloadResult } from '@/services/mspService/mappers/download.mapper';
import { mapFileInfo } from '@/services/mspService/mappers/fileInfo.mapper';
import { mapFileEntryToFileInfo } from '@/services/mspService/mappers/files.mapper';
import { mapHealth } from '@/services/mspService/mappers/health.mapper';
import { mapMspInfo } from '@/services/mspService/mappers/info.mapper';
import { mapPaymentStreams } from '@/services/mspService/mappers/paymentStreams.mapper';
import { mapUploadReceipt } from '@/services/mspService/mappers/upload.mapper';
import type {
  DappFileInfo,
  DappFileOrFolder,
} from '@/services/mspService/types';
import type {
  DappBucket,
  DappDownloadResult,
  DappMspHealth,
  DappMspInfo,
  DappMspNonce,
  DappMspVerifyResult,
  DappUploadReceipt,
} from './types';

async function createClient(baseUrl: string): Promise<MspClient> {
  try {
    const client = await MspClient.connect({ baseUrl });
    return client;
  } catch (error) {
    console.error('Create client failed', error);
    throw error;
  }
}

async function getBucketList(client: MspClient): Promise<DappBucket[]> {
  try {
    const buckets = await client.listBuckets();
    return mapBuckets(buckets);
  } catch (error) {
    console.error('Get bucket list failed', error);
    throw error;
  }
}

async function getHealth(client: MspClient): Promise<DappMspHealth> {
  try {
    const resp = await client.getHealth();
    return mapHealth(resp);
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
}): Promise<DappUploadReceipt> {
  try {
    const uploadResponse = await client?.uploadFile(
      bucketId,
      fileKey.toHex(),
      await fileManager.getFileBlob(),
      address,
      fileLocation,
    );

    return mapUploadReceipt(uploadResponse);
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
}): Promise<DappDownloadResult> {
  try {
    const uploadResponse = await client?.downloadByKey(fileKey);
    return mapDownloadResult(uploadResponse);
  } catch (error) {
    console.error('Download file failed', error);
    console.log('downloadByKey params = ', {
      fileKey,
    });
    throw error;
  }
}

async function getBucket(
  client: MspClient,
  bucketId: string,
): Promise<DappBucket> {
  try {
    const bucket = await client.getBucket(bucketId);
    return mapBucket(bucket);
  } catch (error) {
    console.error('Get bucket failed', error);
    throw error;
  }
}

async function getNonce(
  client: MspClient,
  address: string,
  chainId: number,
): Promise<DappMspNonce> {
  try {
    const nonce = await client.getNonce(address, chainId);
    return mapNonce(nonce);
  } catch (error) {
    console.error('Get nonce failed', error);
    throw error;
  }
}

async function verifySignature(
  client: MspClient,
  message: string,
  signature: string,
): Promise<DappMspVerifyResult> {
  try {
    const token = await client.verify(message, signature);
    return mapVerify(token);
  } catch (error) {
    console.error('Verify signature failed', error);
    throw error;
  }
}

async function getInfo(client: MspClient): Promise<DappMspInfo> {
  try {
    const info = await client.getInfo();
    return mapMspInfo(info);
  } catch (error) {
    console.error('Get info failed', error);
    throw error;
  }
}

async function getFileInfo(
  client: MspClient,
  bucketId: string,
  fileKey: string,
): Promise<DappFileInfo> {
  try {
    const fileInfo = await client.getFileInfo(bucketId, fileKey);
    return mapFileInfo(fileInfo);
  } catch (error) {
    console.error('Get file info failed', error);
    throw error;
  }
}

async function getPaymentStreams(client: MspClient): Promise<DappFileInfo> {
  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ mspService.ts:204 ░▒▒▓▓████████████████████\x1b[0m',
  );
  try {
    const result = await client.getPaymentStreams();

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ mspService.ts:207 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* result = ');
    console.log(result);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );
    return mapPaymentStreams(result);
  } catch (error) {
    console.error('Get payment streams failed', error);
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
  getFileInfo,
  getPaymentStreams,
} as const;
