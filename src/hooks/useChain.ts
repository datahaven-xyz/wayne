import { chains, DEFAULT_CHAIN_KEY } from '@/config/config';
import type { ChainConfig } from '@/config/config.interfaces';
import { useSelectedChainKey } from '@/state/chain/chain.hooks';

export function useChainConfig(): ChainConfig {
  const chainKey = useSelectedChainKey();
  const currentChain = chains.get(chainKey);

  return currentChain ?? chains.get(DEFAULT_CHAIN_KEY)!;
}
