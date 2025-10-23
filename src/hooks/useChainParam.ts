'use client';

import { useParams } from 'next/navigation';
import { CHAIN_KEYS, DEFAULT_CHAIN_KEY } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { useChainKeyStorage } from '@/hooks/useChainKeyStorage';

export function useChainKeyParam(): ChainKey {
  const { chainKey } = useChainKeyStorage();

  const params = useParams();
  const paramChainKey = params?.chainKey as string;

  const network =
    paramChainKey && CHAIN_KEYS.includes(paramChainKey as ChainKey)
      ? (paramChainKey as ChainKey)
      : undefined;

  const result = network || chainKey || DEFAULT_CHAIN_KEY;

  return result as ChainKey;
}
