import type { FileInfo } from '@storagehub-sdk/msp-client';
import type { DappFileInfo } from '@/services/mspService/types';

export function mapFileInfo(fileInfo: FileInfo): DappFileInfo {
  return {
    fileKey: fileInfo.fileKey,
    fingerprint: fileInfo.fingerprint,
    bucketId: fileInfo.bucketId,
    name: fileInfo.name,
    location: fileInfo.location,
    size: fileInfo.size,
    isPublic: fileInfo.isPublic,
    uploadedAt: fileInfo.uploadedAt,
  };
}
