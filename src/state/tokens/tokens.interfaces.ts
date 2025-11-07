import type { ChainKey } from '@/config/config.constants';

export interface MspAuthToken {
  token: string;
  expiresAt: number;
}

export interface MspAuthDecodedToken {
  address: string;
  exp: number;
  iat: number;
}

export type TokensByAddress = Record<string, MspAuthToken>;
export type Tokens = Partial<Record<ChainKey, TokensByAddress>>;
