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
import { format0xPrefixId } from '@/utils/bucketId';
import { isWindowDefined } from '@/utils/window';

export async function getFileList(
  client: MspClient,
  bucketId: string,
  path?: string,
): Promise<DappFileOrFolder[]> {
  try {
    const pathParam = path;
    const result = await client.buckets.getFiles(bucketId, { path: pathParam });
    isWindowDefined() && console.log('🔄 getFileList result = ', result);
    const mappedFiles = mapFileEntryToFileInfo(result);

    return mappedFiles;
  } catch (error) {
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
  const fixedBucketId = format0xPrefixId(bucketId);

  try {
    const uploadResponse = await client?.files.uploadFile(
      fixedBucketId,
      fileKey.toHex(),
      await fileManager.getFileBlob(),
      address,
      fileLocation,
    );
    isWindowDefined() &&
      console.log('✅uploadFile uploadResponse = ', uploadResponse);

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
    const downloadResponse = await client.files.downloadFile(fileKey);
    isWindowDefined() &&
      console.log('🔄 downloadByKey downloadResponse = ', downloadResponse);

    return mapDownloadResult(downloadResponse);
  } catch (error) {
    printMspError(error, '❌ Download file failed');
    throw error;
  }
}

export function getDownloadUrl(client: MspClient, fileKey: string): string {
  // TODO: Use SDK to get download url when it is available
  return `${client.config.baseUrl}/download/${fileKey}`;
}

export async function getFileInfo(
  client: MspClient,
  bucketId: string,
  fileKey: string,
): Promise<DappFileInfo> {
  try {
    const fileInfo = await client.files.getFileInfo(bucketId, fileKey);
    isWindowDefined() && console.log('🔄 getFileInfo fileInfo = ', fileInfo);

    return mapFileInfo(fileInfo);
  } catch (error) {
    printMspError(error, '❌ Get file info failed');
    throw error;
  }
}
