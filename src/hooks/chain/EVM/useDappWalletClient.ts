import { useEffect } from 'react';
import { useSwitchChain, useWalletClient } from 'wagmi';
import { useChainConfig } from '@/hooks/useChainConfig';

export function useDappWalletClient() {
  const chain = useChainConfig();
  const { switchChain } = useSwitchChain();

  const { data: walletClient, ...rest } = useWalletClient({
    chainId: chain.id,
  });

  useEffect(() => {
    switchChain({ chainId: chain.id });
  }, [chain.id, switchChain]);

  return {
    walletClient,
    ...rest,
  };
}
