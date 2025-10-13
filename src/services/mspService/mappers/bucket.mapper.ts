import type { Bucket } from '@storagehub-sdk/msp-client';
import { bucketsSchema } from '@/services/mspService/schemas/bucket.schemas';
import type { MspBucket } from '../types';

export function mapBucket(dto: Bucket): MspBucket {
  return {
    bucketId: dto.bucketId,
    name: dto.name,
    isPublic: dto.isPublic,
    fileCount: dto.fileCount,
    root: dto.root,
    sizeBytes: dto.sizeBytes,
    valuePropId: dto.valuePropId,
  };
}

export function mapBuckets(dto: Bucket[]): MspBucket[] {
  const parsed = bucketsSchema.parse(dto);
  return parsed.map(mapBucket);
}
