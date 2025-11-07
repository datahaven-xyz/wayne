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

type MspAuthByAddress = Record<string, MspAuthToken>;

export type MspAuth = Partial<Record<ChainKey, MspAuthByAddress>>;
