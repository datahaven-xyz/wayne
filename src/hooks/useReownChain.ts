import { useMemo } from 'react';
import { getConfigById } from '@/config/chains.config';
import { reownNetworks } from '@/config/reownWagmiConfig';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { createReownChain } from '@/utils/createChain';

export function useReownChain(chainId: number | string) {
  const { walletInfo } = useWallet();
  const chainCOnfig = useMemo(() => getConfigById(Number(chainId)), [chainId]);

  if (walletInfo?.type === 'injected') {
    return createReownChain(chainCOnfig, true);
  }

  return useMemo(() => {
    return reownNetworks.find((n) => n.id === chainId);
  }, [chainId]);
}
