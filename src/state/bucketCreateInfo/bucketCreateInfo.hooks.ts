import { useAtomValue, useSetAtom } from 'jotai';
import { useCallback } from 'react';
import { useChainKey } from '@/hooks/useChainKey';
import { bucketCreateAcceptedAtom } from './bucketCreateInfo.atoms';

export function useBucketCreateAccepted(): boolean {
  const chainKey = useChainKey();
  const map = useAtomValue(bucketCreateAcceptedAtom);
  return map?.[chainKey] ?? false;
}

export function useSetBucketCreateAccepted() {
  const chainKey = useChainKey();
  const set = useSetAtom(bucketCreateAcceptedAtom);

  return useCallback(
    (accepted: boolean) => {
      set((prev) => {
        const base = prev ?? {};
        if (base[chainKey] === accepted) return prev;
        return { ...base, [chainKey]: accepted };
      });
    },
    [chainKey, set],
  );
}
