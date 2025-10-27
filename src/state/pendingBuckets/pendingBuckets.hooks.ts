import { useAtomValue, useSetAtom } from 'jotai';
import { useCallback } from 'react';
import { useChainKey } from '@/hooks/useChainKey';
import type { DappBucket } from '@/services/mspService/types';
import { type PendingBucket, pendingBucketsAtom } from './pendingBuckets.atoms';

export function usePendingBuckets() {
  const chainKey = useChainKey();
  return useAtomValue(pendingBucketsAtom)[chainKey];
}

export function useAddPendingBucket() {
  const chainKey = useChainKey();

  const set = useSetAtom(pendingBucketsAtom);

  return useCallback(
    (name: string) => {
      const nextItem: PendingBucket = { name, createdAt: Date.now() };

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
        if (!current.length) return prev;

        const names = new Set(bucketList.map((b) => b.name));
        const stillPending = current.filter((b) => !names.has(b.name));
        if (stillPending.length === current.length) return prev;

        return { ...base, [chainKey]: stillPending };
      });
    },
    [chainKey, set],
  );
}
