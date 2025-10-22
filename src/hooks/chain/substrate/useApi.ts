'use client';

import type { ApiPromise } from '@polkadot/api';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useChainConfig } from '@/hooks/useChainConfig';
import { getPolkadotApi } from '@/utils/polkadot';

type UseApiParams = {
  ws?: string[];
  enabled?: boolean;
};

export function useApi(params: UseApiParams = {}): ApiPromise | undefined {
  const enabled = params.enabled ?? true;
  const { ws } = useChainConfig();
  const wsToUse = Object.hasOwn(params, 'ws') ? params.ws : ws;

  const { data: api, error } = useQuery({
    queryKey: ['polkadot-api', wsToUse],
    queryFn: () => getPolkadotApi(wsToUse as string[]),
    staleTime: Number.POSITIVE_INFINITY,
    retry: 3,
    enabled: Boolean(wsToUse?.length) && enabled,
  });

  useEffect(() => {
    if (error) {
      console.error(error);
    }
  }, [error]);

  return api;
}
