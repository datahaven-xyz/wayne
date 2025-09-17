import type { ChainKey } from '@/config/config.constants';

export type MspAuth = Partial<Record<ChainKey, string>>;
