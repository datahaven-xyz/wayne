import { CHAIN_LIST } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';

export function isChainKeyValid(param: string | undefined): param is ChainKey {
  return !!param && CHAIN_LIST.some((chain) => chain.key === param);
}
