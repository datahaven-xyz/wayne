import { atomWithStorage } from 'jotai/utils';
import type { ChainKey } from '@/config/config.constants';
import { createCookieStorage } from '@/utils/cookieStorage';
import { isExpired } from '@/utils/date/date';
import { decodeJwt } from '@/utils/jwt/jwt';
import { AUTH_TOKEN_BASE_KEY, TOKEN_EXPIRY_TIME } from './tokens.constants';
import type { MspAuthDecodedToken, MspAuthToken } from './tokens.interfaces';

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

export function getTokenKey(chainKey: ChainKey) {
  return `${AUTH_TOKEN_BASE_KEY}-${chainKey}`;
}

export function isTokenValid(
  token: string | undefined,
  address?: string,
): boolean {
  if (!token) {
    return false;
  }

  const decodedToken = decodeJwt<MspAuthDecodedToken>(token);

  if (!decodedToken) {
    return false;
  }

  if (address && decodedToken.address !== address) {
    return false;
  }

  return !isExpired(decodedToken.exp * 1000);
}

export function createMspAuthToken(token: string): MspAuthToken {
  const decodedToken = decodeJwt<MspAuthDecodedToken>(token);
  const expiresAt = decodedToken?.exp
    ? decodedToken.exp * 1000
    : Date.now() + TOKEN_EXPIRY_TIME;

  return {
    token,
    expiresAt,
  };
}
