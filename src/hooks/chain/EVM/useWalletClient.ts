import { useWalletClient } from 'wagmi';
import { useChainConfig } from '@/hooks/useChainConfig';

export function useDappWalletClient() {
  const chain = useChainConfig();

  const { data: walletClient, ...rest } = useWalletClient({
    chainId: chain.id,
  });

  return {
    walletClient,
    ...rest,
  };
}
