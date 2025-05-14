import type { UnionToTuple } from 'type-fest';

export enum ChainKey {
  Local = 'local',
}

// ts-unused-exports:disable-next-line
export type ChainKeyTuple = UnionToTuple<ChainKey>;
// ts-unused-exports:disable-next-line
export const CHAIN_KEYS = Object.values(ChainKey) as ChainKeyTuple;
