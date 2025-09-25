import { useAtomValue, useSetAtom } from 'jotai';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';
import { DEFAULT_CHAIN_KEY } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { selectedChainKeyAtom } from './chain.atoms';
import { isChainKeyValid } from './chain.utils';

const firstSegment = (pathname: string): string | undefined =>
  pathname.split('/').filter(Boolean)[0];

export function useSelectedChainKey(): ChainKey {
  const pathname = usePathname();
  const storedKey = useAtomValue(selectedChainKeyAtom);

  const fromPath = firstSegment(pathname);
  const key = isChainKeyValid(fromPath) ? (fromPath as ChainKey) : undefined;

  return key ?? storedKey ?? DEFAULT_CHAIN_KEY;
}

export function useSetChainKey(shouldPush = true): (key: ChainKey) => void {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const setChainKey = useSetAtom(selectedChainKeyAtom);

  return useCallback(
    (key: ChainKey) => {
      setChainKey(key);
      if (!shouldPush) return;

      const parts = pathname.split('/').filter(Boolean);
      const current = parts[0];

      if (current === key) return;

      parts[0] = key;
      const query = searchParams?.toString();
      const nextPath = `/${parts.join('/')}${query ? `?${query}` : ''}`;

      router.push(nextPath);
    },
    [pathname, router, searchParams, setChainKey, shouldPush],
  );
}
