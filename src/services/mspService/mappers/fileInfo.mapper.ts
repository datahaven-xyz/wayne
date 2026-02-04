import type { StorageFileInfo } from '@storagehub-sdk/msp-client';
import { fileInfoSchema } from '@/services/mspService/schemas/fileInfo.schemas';
import type { DappFileInfo } from '@/services/mspService/types';

export function mapFileInfo(fileInfo: StorageFileInfo): DappFileInfo {
  const parsed = fileInfoSchema.parse(fileInfo);
  return {
    fileKey: parsed.fileKey,
    fingerprint: parsed.fingerprint,
    bucketId: parsed.bucketId,
    name: parsed.name,
    location: parsed.location,
    size: parsed.size,
    isPublic: parsed.isPublic,
    uploadedAt: parsed.uploadedAt,
    blockHash: parsed.blockHash,
    txHash: parsed.txHash,
  };
}
