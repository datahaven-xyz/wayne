import { useMemo } from 'react';
import { reownNetworks } from '@/config/reownWagmiConfig';

export function useReownChain(chainId: number | string) {
  return useMemo(() => {
    return reownNetworks.find((n) => n.id === chainId);
  }, [chainId]);
}
