'use client';

import { useLocalStorage } from '@mantine/hooks';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { useCallback } from 'react';
import {
  CHAIN_CONFIGS,
  CHAIN_KEYS,
  DEFAULT_CHAIN_KEY,
} from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { useSwitchChain } from '@/hooks/chain/EVM/useSwitchChain';
import { getNewChainKeyRoute } from '@/utils/routes/routes';

const CHAIN_KEY_STORAGE_KEY = 'selected-chain-key';

function useChainKeyStorage(): {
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
  const currentChainKey = useChainKey();
  const { switchChain } = useSwitchChain();

  const handleChangeChainKey = useCallback(
    (key: ChainKey) => {
      setChainKey(key);
      const newPath = getNewChainKeyRoute(pathname, currentChainKey, key);
      const newChain = CHAIN_CONFIGS.get(key);
      switchChain({ targetChainId: newChain?.id as number });
      router.push(newPath);
    },
    [setChainKey, router, pathname, currentChainKey, switchChain],
  );

  return handleChangeChainKey;
}
