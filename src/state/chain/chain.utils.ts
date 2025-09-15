import { CHAIN_KEYS, type ChainKey } from '@/config/config.constants';

export function isChainKeyValid(param: string | undefined): param is ChainKey {
  return !!param && CHAIN_KEYS.includes(param as ChainKey);
}
