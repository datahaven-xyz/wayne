import { atom } from 'jotai';
import { atomWithStorage, loadable } from 'jotai/utils';
import { createCookieStorage } from '@/utils/cookieStorage';
import { isExpired } from '@/utils/date/date';
import { decodeJwt } from '@/utils/jwt/jwt';
import { MSP_AUTH_TOKEN_DURATION, mspAuthCookieKey } from './mspAuth.constants';
import type { MspAuth, MspAuthToken } from './mspAuth.interfaces';

// Use longer cookie expiry to accommodate multiple tokens with different expiry times
// Set to a day to ensure we don't lose valid tokens due to cookie expiry
const cookieStorage = createCookieStorage<MspAuth>(24 * 60 * 60 * 1000);

const mspAuthAtom = atomWithStorage<MspAuth>(
  mspAuthCookieKey,
  {},
  cookieStorage,
  { getOnInit: true },
);

type MspDecodedToken = {
  address: string;
  exp: number;
  iat: number;
};

export function createMspAuthToken(token: string): MspAuthToken {
  const decodedToken = decodeJwt<MspDecodedToken>(token);
  const expiresAt = decodedToken?.exp
    ? decodedToken.exp * 1000
    : Date.now() + MSP_AUTH_TOKEN_DURATION;

  return {
    token,
    expiresAt,
  };
}

export function isTokenExpired(authToken: MspAuthToken): boolean {
  return isExpired(authToken.expiresAt);
}

function cleanupExpiredTokens(auth: MspAuth): MspAuth {
  const cleaned: MspAuth = {};

  for (const [chainKey, addressMap] of Object.entries(auth)) {
    if (!addressMap) {
      continue;
    }

    const cleanedByAddress: Record<string, MspAuthToken> = {};
    for (const [address, authToken] of Object.entries(addressMap)) {
      if (authToken && !isTokenExpired(authToken)) {
        cleanedByAddress[address] = authToken;
      }
    }

    if (Object.keys(cleanedByAddress).length > 0) {
      cleaned[chainKey as keyof MspAuth] = cleanedByAddress;
    }
  }

  return cleaned;
}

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
