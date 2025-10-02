import { atom } from 'jotai';
import { atomWithStorage, loadable } from 'jotai/utils';
import { createCookieStorage } from '@/utils/cookieStorage';
import { isExpired } from '@/utils/date/date';
import { MSP_AUTH_TOKEN_DURATION, mspAuthCookieKey } from './mspAuth.constants';
import type { MspAuth, MspAuthToken } from './mspAuth.interfaces';

// Use longer cookie expiry to accommodate multiple tokens with different expiry times
// Set to 7 days to ensure we don't lose valid tokens due to cookie expiry
const cookieStorage = createCookieStorage<MspAuth>(7 * 24 * 60 * 60 * 1000);

export function createMspAuthToken(token: string): MspAuthToken {
  return {
    token,
    expiresAt: Date.now() + MSP_AUTH_TOKEN_DURATION,
  };
}

export function isTokenExpired(authToken: MspAuthToken): boolean {
  return isExpired(authToken.expiresAt);
}

function cleanupExpiredTokens(auth: MspAuth): MspAuth {
  const cleaned: MspAuth = {};

  for (const [chainKey, authToken] of Object.entries(auth)) {
    if (authToken && !isTokenExpired(authToken)) {
      cleaned[chainKey as keyof MspAuth] = authToken;
    }
  }

  return cleaned;
}

export const mspAuthAtom = atomWithStorage<MspAuth>(
  mspAuthCookieKey,
  {},
  cookieStorage,
  { getOnInit: true },
);

// Derived atom that automatically cleans up expired tokens
export const cleanedMspAuthAtom = atom(
  async (get) => {
    const auth = (await get(mspAuthAtom)) as MspAuth;
    return cleanupExpiredTokens(auth);
  },
  (_, set, newAuth: MspAuth) => {
    set(mspAuthAtom, newAuth);
  },
);

export const loadableMspAuthAtom = loadable(
  atom<Promise<MspAuth>>(async (get) => get(cleanedMspAuthAtom) as MspAuth),
);
