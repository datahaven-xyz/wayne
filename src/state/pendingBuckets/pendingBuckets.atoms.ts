import { atomWithStorage } from 'jotai/utils';
import type { ChainKey } from '@/config/config.constants';

export type PendingBucket = {
  name: string;
  expiresAt: number;
};

type PendingBucketMap = Partial<Record<ChainKey, PendingBucket[]>>;

const key = '@wayne/pending_buckets';

export const pendingBucketsAtom = atomWithStorage<PendingBucketMap>(key, {});
