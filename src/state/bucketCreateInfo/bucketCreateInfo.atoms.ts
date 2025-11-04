import { atomWithStorage } from 'jotai/utils';
import type { ChainKey } from '@/config/config.constants';

type BucketCreateAcceptedMap = Partial<Record<ChainKey, boolean>>;

const storageKey = '@wayne/bucket_create_accepted';

export const bucketCreateAcceptedAtom =
  atomWithStorage<BucketCreateAcceptedMap>(storageKey, {});
