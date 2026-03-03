import type { Bucket } from '@storagehub-sdk/msp-client';
import { bucketsSchema } from '@/services/mspService/schemas/bucket.schemas';
import type { HexString } from '@/types/hex';
import type { DappBucket } from '../types';

export function mapBucket(dto: Bucket): DappBucket {
  return {
    bucketId: dto.bucketId as HexString,
    name: dto.name,
    isPublic: dto.isPublic,
    fileCount: dto.fileCount,
    root: dto.root as HexString,
    sizeBytes: dto.sizeBytes,
    valuePropId: dto.valuePropId as HexString,
  };
}

export function mapBuckets(dto: Bucket[]): DappBucket[] {
  const parsed = bucketsSchema.parse(dto);

  return parsed.map(mapBucket);
}
