import { atomWithStorage } from 'jotai/utils';
import { ChainKey } from '@/config/config.constants';

export const defaultChain = ChainKey.TESTNET;

export const selectedChainKeyAtom = atomWithStorage<ChainKey>(
  'selected-chain-key',
  defaultChain,
);
