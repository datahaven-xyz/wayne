import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';
import type { ChainKey } from '@/config/config.constants';
import { TOKENS_KEY } from './tokens.constants';
import type { Tokens } from './tokens.interfaces';
import { cleanupExpiredTokens } from './tokens.utils';

const tokensStorageAtom = atomWithStorage<Tokens>(TOKENS_KEY, {});

export const tokensAtom = atom(
  (get) => {
    const tokens = get(tokensStorageAtom);

    return cleanupExpiredTokens(tokens);
  },
  (_, set, newTokens: Tokens) => {
    set(tokensStorageAtom, newTokens);
  },
);

export const setTokenAtom = atom(
  null,
  (
    get,
    set,
    {
      chainKey,
      address,
      token,
    }: { chainKey: ChainKey; address: string; token: string },
  ) => {
    const tokens = get(tokensAtom);
    const chainTokens = tokens?.[chainKey] ?? {};

    set(tokensAtom, {
      ...tokens,
      [chainKey]: { ...chainTokens, [address]: { token } },
    });
  },
);
