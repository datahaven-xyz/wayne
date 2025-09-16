import type { ChainKey } from '@/config';

export type MspAuth = Partial<Record<ChainKey, string>>;

export interface UseMspAuthReturn {
  isLoading: boolean;
  selectedMspAuth: MspAuth;
  setToken: (token: string, chainKey: ChainKey) => void;
}
