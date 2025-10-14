import { useMemo } from 'react';
import { CHAIN_CONFIGS, DEFAULT_CHAIN_KEY } from '@/config/chains.config';
import type { ChainConfig } from '@/config/config.interfaces';
import { useSelectedChainKey } from '@/state/chain/chain.hooks';

export function useChainConfig(): ChainConfig {
  const chainKey = useSelectedChainKey();
  const currentChain = CHAIN_CONFIGS.get(chainKey);

  return useMemo(
    () => currentChain ?? CHAIN_CONFIGS.get(DEFAULT_CHAIN_KEY)!,
    [currentChain],
  );
}
