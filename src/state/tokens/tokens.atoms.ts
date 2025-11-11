import { atom } from 'jotai';
import { CHAIN_KEYS } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { createTokenAtom } from './tokens.utils';

export const tokenAtomsByChainKey = CHAIN_KEYS.reduce(
  (acc, chainKey) => {
    acc[chainKey] = createTokenAtom(chainKey);
    return acc;
  },
  {} as Record<ChainKey, ReturnType<typeof createTokenAtom>>,
);

// export const tokensAtom = atom(
//   (get) => {
//     const tokens = get(tokensStorageAtom);

//     return cleanupExpiredTokens(tokens);
//   },
//   (_, set, newTokens: Tokens) => {
//     set(tokensStorageAtom, newTokens);
//   },
// );

export const addTokenAtom = atom(
  null,
  (_, set, { chainKey, token }: { chainKey: ChainKey; token: string }) => {
    const tokenAtom = tokenAtomsByChainKey[chainKey];

    set(tokenAtom, token);
  },
);
