import { atom } from 'jotai';
import { atomFamily, atomWithStorage, loadable } from 'jotai/utils';

import type { ChainKey } from '@/config/config.constants';
import { createCookieStorage } from '@/utils/cookieStorage';
import { mspAuthCookieKey } from './mspAuth.constants';
import type { MspAuth } from './mspAuth.interfaces';

const cookieStorage = createCookieStorage<MspAuth>();

export const selectedMspAuthAtom = atomWithStorage<MspAuth>(
  mspAuthCookieKey,
  {},
  cookieStorage,
  { getOnInit: true },
);

// Per-chain atom family
export const mspAuthByChainAtom = atomFamily((chainKey: ChainKey) =>
  atom(
    (get) => (get(selectedMspAuthAtom) as MspAuth)[chainKey],
    (get, set, token?: string) => {
      const prev = get(selectedMspAuthAtom) as MspAuth;
      const next: MspAuth = { ...prev };
      if (token == null || token === '') {
        delete next[chainKey];
      } else {
        next[chainKey] = token;
      }
      set(selectedMspAuthAtom, next);
    },
  ),
);

export const loadableSelectedMspAuthAtom = loadable(
  atom<Promise<MspAuth>>(async (get) => get(selectedMspAuthAtom) as MspAuth),
);
