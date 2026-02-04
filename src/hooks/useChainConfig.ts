import { useMemo } from 'react';
import { getChainConfig } from '@/config/chains.config';
import type { ChainConfig } from '@/config/config.interfaces';
import { useChainKey } from '@/hooks/useChainKey';

export function useChainConfig(): ChainConfig {
  const chainKey = useChainKey();

  return useMemo(() => getChainConfig(chainKey), [chainKey]);
}
