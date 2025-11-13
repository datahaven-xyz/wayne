import { atomWithStorage } from 'jotai/utils';
import type { ChainKey } from '@/config/config.constants';
import { createCookieStorage } from '@/utils/cookieStorage';
import { isExpired } from '@/utils/date/date';
import { decodeJwt } from '@/utils/jwt/jwt';
import { AUTH_TOKEN_BASE_KEY, TOKEN_EXPIRY_TIME } from './tokens.constants';
import type { MspAuthDecodedToken, MspAuthSession } from './tokens.interfaces';

const cookieStorage = createCookieStorage<string | undefined>(
  TOKEN_EXPIRY_TIME,
);

export function createTokenAtom(chainKey: ChainKey) {
  return atomWithStorage<string | undefined>(
    getTokenKey(chainKey),
    undefined,
    cookieStorage,
    { getOnInit: true },
  );
}

export function removeToken(chainKey: ChainKey) {
  return cookieStorage.removeItem(getTokenKey(chainKey));
}

export function getTokenKey(chainKey: ChainKey) {
  return `${AUTH_TOKEN_BASE_KEY}-${chainKey}`;
}

export function isTokenValid(
  token: string | undefined,
  address?: string,
):
  | { isValid: false; session: undefined }
  | { isValid: true; session: MspAuthSession } {
  if (!token) {
    return { isValid: false, session: undefined };
  }

  const decodedToken = decodeJwt<MspAuthDecodedToken>(token);

  if (!decodedToken) {
    return { isValid: false, session: undefined };
  }

  if (address && decodedToken.address !== address) {
    return { isValid: false, session: undefined };
  }

  const expiresAt = decodedToken.exp * 1000;

  if (isExpired(expiresAt)) {
    return { isValid: false, session: undefined };
  }

  return {
    isValid: true,
    session: { token, address: decodedToken.address, expiresAt },
  };
}
