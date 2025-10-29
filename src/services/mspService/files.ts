import type { H256 } from '@polkadot/types/interfaces';
import type { FileManager } from '@storagehub-sdk/core';
import type { MspClient } from '@storagehub-sdk/msp-client';
import { mapDownloadResult } from '@/services/mspService/mappers/download.mapper';
import { mapFileInfo } from '@/services/mspService/mappers/fileInfo.mapper';
import { mapFileEntryToFileInfo } from '@/services/mspService/mappers/files.mapper';
import { mapUploadReceipt } from '@/services/mspService/mappers/upload.mapper';
import { printMspError } from '@/services/mspService/mspError.utils';
import type {
  DappDownloadResult,
  DappFileInfo,
  DappFileOrFolder,
  DappUploadReceipt,
} from '@/services/mspService/types';

export async function getFileList(
  client: MspClient,
  bucketId: string,
  path?: string,
): Promise<DappFileOrFolder[]> {
  try {
    const pathParam = path;
    const result = await client.buckets.getFiles(bucketId, { path: pathParam });
    const mappedFiles = mapFileEntryToFileInfo(result);

    return mappedFiles;
  } catch (error) {
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ files.ts:28 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* error = ');
    console.log(error);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );
    printMspError(error, '❌ Get files failed');
    throw error;
  }
}

export async function uploadFile({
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
    const uploadResponse = await client?.files.uploadFile(
      bucketId,
      fileKey.toHex(),
      await fileManager.getFileBlob(),
      address,
      fileLocation,
    );

    return mapUploadReceipt(uploadResponse);
  } catch (error) {
    printMspError(error, '❌ Upload file failed');
    throw error;
  }
}

export async function downloadByKey(
  client: MspClient,
  fileKey: string,
): Promise<DappDownloadResult> {
  try {
    const uploadResponse = await client.files.downloadFile(fileKey);
    return mapDownloadResult(uploadResponse);
  } catch (error) {
    printMspError(error, '❌ Download file failed');
    throw error;
  }
}

export async function getFileInfo(
  client: MspClient,
  bucketId: string,
  fileKey: string,
): Promise<DappFileInfo> {
  try {
    const fileInfo = await client.files.getFileInfo(bucketId, fileKey);
    return mapFileInfo(fileInfo);
  } catch (error) {
    printMspError(error, '❌ Get file info failed');
    throw error;
  }
}
