import { atom } from 'jotai';
import { atomFamily, atomWithStorage, loadable } from 'jotai/utils';

import { CHAIN_KEYS, type ChainKey } from '@/config/config.constants';
import { createCookieStorage } from '@/utils/cookieStorage';
import { key } from './mspAuth.constants';
import type { MspAuth } from './mspAuth.interfaces';

const cookieStorage = createCookieStorage<MspAuth>();

export const selectedMspAuthAtom = atomWithStorage<MspAuth>(
  key,
  {},
  cookieStorage,
);

// Helpers
function isChainKey(input: string): input is ChainKey {
  return (CHAIN_KEYS as string[]).includes(input);
}

function sanitizeMspAuth(value: unknown): MspAuth {
  if (value == null || typeof value !== 'object') {
    return {};
  }
  const obj = value as Record<string, unknown>;
  const out: MspAuth = {};
  for (const [k, v] of Object.entries(obj)) {
    if (isChainKey(k) && typeof v === 'string' && v.length > 0) {
      out[k as ChainKey] = v;
    }
  }
  return out;
}

// Read-through validated atom
export const safeSelectedMspAuthAtom = atom(
  (get) => sanitizeMspAuth(get(selectedMspAuthAtom)),
  (_get, set, next: MspAuth) => {
    set(selectedMspAuthAtom, sanitizeMspAuth(next));
  },
);

// Per-chain atom family
export const mspAuthByChainAtom = atomFamily((chainKey: ChainKey) =>
  atom(
    (get) => get(safeSelectedMspAuthAtom)[chainKey],
    (get, set, token?: string) => {
      const prev = get(safeSelectedMspAuthAtom);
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

// SSR-safe loadable
export const loadableSelectedMspAuthAtom = loadable(
  atom<Promise<MspAuth>>(async (get) => get(safeSelectedMspAuthAtom)),
);
