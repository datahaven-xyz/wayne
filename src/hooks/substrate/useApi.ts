'use client';

import { getPolkadotApi } from '@moonbeam-network/xcm-utils';
import type { ApiPromise } from '@polkadot/api';
import { useQuery } from '@tanstack/react-query';
import { useChainConfig } from '@/hooks/useChainConfig';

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

  if (error) {
    console.error(error);
  }

  return api;
}
