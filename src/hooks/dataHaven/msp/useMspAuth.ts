import { useMutation } from '@tanstack/react-query';
import { useChainId } from 'wagmi';
import {
  getHost,
  getOrigin,
  persistTokenForChain,
} from '@/components/providers/ReownWagmiProvider/siwx/siwx.utils';
import { useDappWalletClient } from '@/hooks/chain/EVM/useDappWalletClient';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';
import { mspService } from '@/services/mspService';

interface UseMspAuthResult {
  signIn: () => Promise<{ token: string; user?: unknown } | undefined>;
  isSigning: boolean;
  error: unknown;
  data: { token: string; user?: unknown } | undefined;
}

type Props = {
  onSuccess?: () => void;
};

export function useMspAuth({ onSuccess }: Props): UseMspAuthResult {
  const client = useMspClient();
  const { address, isConnected } = useWallet();
  const chainId = useChainId();
  const { walletClient } = useDappWalletClient();
  const { errorNotification } = useMspNotifications();
  const chainConfig = useChainConfig();
  const domain = getHost();
  const uri = getOrigin();

  const mutation = useMutation({
    mutationKey: ['mspAuth', address, chainId],
    mutationFn: async () => {
      if (!client) throw new Error('MSP client not ready');
      if (!isConnected || !address) throw new Error('Wallet not connected');
      if (!chainId) throw new Error('Missing chainId');
      if (!walletClient) throw new Error('Missing walletClient');

      const session = await mspService.SIWE(client, walletClient, domain, uri);

      if (!session.token) {
        throw new Error('Failed to exchange SIWX session for token');
      }

      await persistTokenForChain(chainConfig, session.token);

      return { token: session.token, user: session.user };
    },
    onError: (error) => {
      console.error(error);
      errorNotification({
        action: MSP_ACTIONS.AUTH,
        message: error.message,
      });
    },
    onSuccess: () => {
      onSuccess?.();
    },
  });

  return {
    signIn: mutation.mutateAsync,
    isSigning: mutation.isPending,
    error: mutation.error,
    data: mutation.data,
  };
}
