import type { ChainKey } from '@/config/config.constants';

export interface MspAuthToken {
  token: string;
  expiresAt: number; // timestamp when token expires
}

export type MspAuth = Partial<Record<ChainKey, MspAuthToken>>;
