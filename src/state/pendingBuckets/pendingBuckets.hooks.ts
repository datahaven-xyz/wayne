import { useAtomValue, useSetAtom } from 'jotai';
import { useCallback } from 'react';
import { useChainKey } from '@/hooks/useChainKey';
import type { DappBucket } from '@/services/mspService/types';
import { isExpired } from '@/utils/date/date';
import { type PendingBucket, pendingBucketsAtom } from './pendingBuckets.atoms';

const PENDING_FILE_TTL = 5 * 60 * 1000;

function cleanupExpiredBuckets(files: PendingBucket[]): PendingBucket[] {
  return files.filter((file) => !isExpired(file.expiresAt));
}

export function usePendingBuckets() {
  const chainKey = useChainKey();
  return useAtomValue(pendingBucketsAtom)[chainKey];
}

export function useAddPendingBucket() {
  const chainKey = useChainKey();

  const set = useSetAtom(pendingBucketsAtom);

  return useCallback(
    (name: string) => {
      const nextItem: PendingBucket = {
        name,
        expiresAt: Date.now() + PENDING_FILE_TTL,
      };

      set((prev) => {
        const base = prev ?? {};
        const list = base[chainKey] ?? [];
        if (list.some((b) => b.name === name)) return prev;
        const nextList = [...list, nextItem];
        return { ...base, [chainKey]: nextList };
      });
    },
    [chainKey, set],
  );
}

export function useResolvePendingBuckets() {
  const chainKey = useChainKey();
  const set = useSetAtom(pendingBucketsAtom);

  return useCallback(
    (bucketList?: DappBucket[]) => {
      if (!bucketList?.length) return;

      set((prev) => {
        const base = prev ?? {};
        const current = base[chainKey] ?? [];
        if (!current.length) {
          return prev;
        }

        const cleanCurrent = cleanupExpiredBuckets(current);
        const names = new Set(bucketList.map((b) => b.name));
        const stillPending = cleanCurrent.filter((b) => !names.has(b.name));

        if (stillPending.length === current.length) {
          return prev;
        }

        return { ...base, [chainKey]: stillPending };
      });
    },
    [chainKey, set],
  );
}
