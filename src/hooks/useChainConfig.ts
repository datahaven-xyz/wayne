import { useMemo } from 'react';
import { CHAIN_CONFIGS, DEFAULT_CHAIN_KEY } from '@/config/chains.config';
import type { ChainConfig } from '@/config/config.interfaces';
import { useChainKeyParam } from '@/hooks/useChainParam';

export function useChainConfig(): ChainConfig {
  const chainKey = useChainKeyParam();
  const currentChain = CHAIN_CONFIGS.get(chainKey);

  return useMemo(
    () => currentChain ?? CHAIN_CONFIGS.get(DEFAULT_CHAIN_KEY)!,
    [currentChain],
  );
}
