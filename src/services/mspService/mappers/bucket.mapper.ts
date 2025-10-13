import type { Bucket } from '@storagehub-sdk/msp-client';
import { bucketSchema } from '../schemas/bucket.schemas';
import { bucketsSchema } from '../schemas/buckets.schemas';
import type { MspBucket, MspBuckets } from '../types';

export function mapBucket(dto: Bucket): MspBucket {
  const parsed = bucketSchema.parse(dto);
  return parsed;
}

export function mapBuckets(dto: Bucket[]): MspBuckets {
  const parsed = bucketsSchema.parse(dto);
  return parsed;
}
