import type { ChainKey } from '@/config/config.constants';

export interface MspAuthToken {
  token: string;
  expiresAt: number; // timestamp when token expires
}
type MspAuthByAddress = Partial<Record<string, MspAuthToken>>;

export type MspAuth = Partial<Record<ChainKey, MspAuthByAddress>>;
