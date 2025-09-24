import type { UnionToTuple } from 'type-fest';

export const DAPP_NAME = 'Wayne';

export enum ChainKey {
  LOCAL = 'local',
  STAGENET = 'stagenet',
  TESTNET = 'testnet',
  MAINNET = 'mainnet',
}

export type ChainKeyTuple = UnionToTuple<ChainKey>;
export const CHAIN_KEYS = Object.values(ChainKey) as ChainKeyTuple;
