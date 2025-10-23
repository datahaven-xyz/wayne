'use client';

import { useLocalStorage } from '@mantine/hooks';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { CHAIN_KEYS, DEFAULT_CHAIN_KEY } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';

const CHAIN_KEY_STORAGE_KEY = 'selected-chain-key';

export function useChainKeyStorage(): {
  chainKey: string;
  setChainKey: (val: string | ((prevState: string) => string)) => void;
} {
  const [chainKey, setChainKey] = useLocalStorage<string>({
    key: CHAIN_KEY_STORAGE_KEY,
  });

  return { chainKey, setChainKey };
}

export function useChainKey(): ChainKey {
  const { chainKey } = useChainKeyStorage();

  const params = useParams();
  const paramChainKey = params?.chainKey as string;

  const network =
    paramChainKey && CHAIN_KEYS.includes(paramChainKey as ChainKey)
      ? (paramChainKey as ChainKey)
      : undefined;

  const result = network || chainKey || DEFAULT_CHAIN_KEY;

  return result as ChainKey;
}

export function useSetChainKey(): (key: ChainKey) => void {
  const { setChainKey } = useChainKeyStorage();
  const router = useRouter();
  const pathname = usePathname();
  const chainKey = useChainKey();

  const handleChangeChainKey = useCallback(
    (key: ChainKey) => {
      setChainKey(key);

      // Replace the current chain key with the new one
      let newPath = pathname.replace(`/${chainKey}`, `/${key}`);

      // If the path has segments after the chain key, truncate to just the first segment
      // Examples:
      // /stagnet/buckets/someid/somefolder -> /local/buckets
      // /stagnet/settings/someid -> /local/settings
      // /stagnet/payments/someid/somefolder -> /local/payments
      const pathSegments = newPath.split('/').filter(Boolean);
      if (pathSegments.length > 2) {
        // Keep only: /{newChainKey}/{firstSegment}
        newPath = `/${pathSegments[0]}/${pathSegments[1]}`;
      }

      router.push(newPath);
    },
    [setChainKey, router, pathname, chainKey],
  );

  return handleChangeChainKey;
}
