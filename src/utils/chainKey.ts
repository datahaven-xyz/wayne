import { ChainKey } from '@/config/config.constants';
import type { ChainConfig } from '@/config/config.interfaces';

// Priority order: MAINNET → TESTNET → STAGENET → LOCAL → STAGENET (fallback)
export function getDefaultChainKey(
  CHAIN_CONFIGS: Map<ChainKey, ChainConfig>,
): ChainKey {
  if (CHAIN_CONFIGS.has(ChainKey.MAINNET)) {
    return ChainKey.MAINNET;
  }
  if (CHAIN_CONFIGS.has(ChainKey.TESTNET)) {
    return ChainKey.TESTNET;
  }
  if (CHAIN_CONFIGS.has(ChainKey.STAGENET)) {
    return ChainKey.STAGENET;
  }
  if (CHAIN_CONFIGS.has(ChainKey.LOCAL)) {
    return ChainKey.LOCAL;
  }
  // Fallback to stagenet if no other chains are available
  return ChainKey.STAGENET;
}
