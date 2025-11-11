import { atomWithStorage } from 'jotai/utils';
import type { ChainKey } from '@/config/config.constants';
import { createCookieStorage } from '@/utils/cookieStorage';
import { isExpired } from '@/utils/date/date';
import { decodeJwt } from '@/utils/jwt/jwt';
import { AUTH_TOKEN_BASE_KEY, TOKEN_EXPIRY_TIME } from './tokens.constants';
import type {
  MspAuthDecodedToken,
  MspAuthToken,
  Tokens,
} from './tokens.interfaces';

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

function getTokenKey(chainKey: ChainKey) {
  return `${AUTH_TOKEN_BASE_KEY}-${chainKey}`;
}

export function getToken(
  tokens: Tokens,
  chainKey: ChainKey,
  address: string,
): string | undefined {
  return tokens?.[chainKey]?.[address]?.token;
}

export function isTokenExpired(authToken: MspAuthToken): boolean {
  return isExpired(authToken.expiresAt);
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

export function cleanupExpiredTokens(auth: Tokens): Tokens {
  const cleaned: Tokens = {};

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
      cleaned[chainKey as keyof Tokens] = cleanedByAddress;
    }
  }

  return cleaned;
}
