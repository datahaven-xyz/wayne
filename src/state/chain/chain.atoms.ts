import { atomWithStorage } from 'jotai/utils';
import { DEFAULT_CHAIN_KEY } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';

export const selectedChainKeyAtom = atomWithStorage<ChainKey>(
  'selected-chain-key',
  DEFAULT_CHAIN_KEY,
);
