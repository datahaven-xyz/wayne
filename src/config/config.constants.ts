import type { UnionToTuple } from 'type-fest';

export const DAPP_NAME = 'Haven Dapp';

export enum ChainKey {
  STAGENET = 'stagenet',
  TESTNET = 'testnet',
  MAINNET = 'mainnet',
}

// ts-unused-exports:disable-next-line
export type ChainKeyTuple = UnionToTuple<ChainKey>;
// ts-unused-exports:disable-next-line
export const CHAIN_KEYS = Object.values(ChainKey) as ChainKeyTuple;
