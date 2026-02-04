import { useMemo } from 'react';
import { useApi } from '@/hooks/chain/substrate/useApi';

export function useBucketDeposit(): bigint {
  const api = useApi({});

  const bucketDeposit = useMemo(() => {
    const result = api?.consts.providers.bucketDeposit;
    if (!result) {
      return BigInt(0);
    }
    return result.toBigInt();
  }, [api?.consts.providers.bucketDeposit]);

  return bucketDeposit;
}
