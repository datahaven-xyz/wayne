'use client';

import { useApi } from '@/hooks/chain/substrate/useApi';
import { useApiCall } from '@/hooks/chain/substrate/useApiCall';

interface BspCountValue {
  toNumber: () => number;
}

function transformBspCount(value?: BspCountValue): number | undefined {
  if (!value) {
    return undefined;
  }

  return value.toNumber();
}

export function useBspCount(): number | undefined {
  const api = useApi();

  return useApiCall(api?.query.providers.bspCount, [], transformBspCount);
}
