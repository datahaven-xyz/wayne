import { CHAIN_KEYS } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';

export function isChainKeyValid(param: string | undefined): param is ChainKey {
  return !!param && CHAIN_KEYS.some((key) => key === param);
}
