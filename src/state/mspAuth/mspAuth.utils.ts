import { isExpired } from '@/utils/date/date';
import { decodeJwt } from '@/utils/jwt/jwt';
import { MSP_AUTH_TOKEN_DURATION } from './mspAuth.constants';
import type {
  MspAuth,
  MspAuthDecodedToken,
  MspAuthToken,
} from './mspAuth.interfaces';

export function isTokenExpired(authToken: MspAuthToken): boolean {
  return isExpired(authToken.expiresAt);
}

export function createMspAuthToken(token: string): MspAuthToken {
  const decodedToken = decodeJwt<MspAuthDecodedToken>(token);
  const expiresAt = decodedToken?.exp
    ? decodedToken.exp * 1000
    : Date.now() + MSP_AUTH_TOKEN_DURATION;

  return {
    token,
    expiresAt,
  };
}

export function cleanupExpiredTokens(auth: MspAuth): MspAuth {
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
