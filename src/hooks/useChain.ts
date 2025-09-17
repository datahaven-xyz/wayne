import { chains, DEFAULT_CHAIN_KEY } from '@/config/config';
import type { ChainConfig } from '@/config/config.interfaces';
import { useSelectedChainKey } from '@/state/chain/chain.hooks';

export function useChain(): ChainConfig {
  const chainKey = useSelectedChainKey();
  return chains.get(chainKey) ?? chains.get(DEFAULT_CHAIN_KEY)!;
}
