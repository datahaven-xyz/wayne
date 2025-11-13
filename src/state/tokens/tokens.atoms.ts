import { type Atom, atom } from 'jotai';
import { loadable } from 'jotai/utils';
import type { Loadable } from 'jotai/vanilla/utils/loadable';
import { CHAIN_KEYS } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { createTokenAtom, removeToken } from './tokens.utils';

export const tokenAtomsByChainKey = CHAIN_KEYS.reduce(
  (acc, chainKey) => {
    acc[chainKey] = createTokenAtom(chainKey);
    return acc;
  },
  {} as Record<ChainKey, ReturnType<typeof createTokenAtom>>,
);

export const loadableTokenAtomsByChainKey = CHAIN_KEYS.reduce(
  (acc, chainKey) => {
    acc[chainKey] = loadable(tokenAtomsByChainKey[chainKey]);
    return acc;
  },
  {} as Record<ChainKey, Atom<Loadable<string | undefined>>>,
);

export const addTokenAtom = atom(
  null,
  (
    _,
    set,
    { chainKey, token }: { chainKey: ChainKey; token: string | undefined },
  ) => {
    const tokenAtom = tokenAtomsByChainKey[chainKey];

    token
      ? set(tokenAtom, token)
      : removeToken(chainKey).then(() => set(tokenAtom, undefined));
  },
);
