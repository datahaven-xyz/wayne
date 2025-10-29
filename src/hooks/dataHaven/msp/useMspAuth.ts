import { useMutation } from '@tanstack/react-query';
import { useChainId } from 'wagmi';
import { useDappWalletClient } from '@/hooks/chain/EVM/useDappWalletClient';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { mspService } from '@/services/mspService';
import { useSetMspAuth } from '@/state/mspAuth/mspAuth.hooks';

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
  const setMspAuth = useSetMspAuth();
  const { address, isConnected } = useWallet();
  const chainId = useChainId();
  // const { signMessageAsync } = useSignMessage();
  const { walletClient } = useDappWalletClient();
  const { errorNotification } = useMspNotifications();

  const mutation = useMutation({
    mutationKey: ['mspAuth', address, chainId],
    mutationFn: async () => {
      if (!client) throw new Error('MSP client not ready');
      if (!isConnected || !address) throw new Error('Wallet not connected');
      if (!chainId) throw new Error('Missing chainId');
      if (!walletClient) throw new Error('Missing walletClient');

      const session = await mspService.SIWE(client, walletClient);
      console.log('session = ', session);
      // const { message } = (await mspService.getNonce(
      //   client,
      //   address,
      //   Number(chainId),
      // )) as { message: string };

      // const signature = await signMessageAsync({ message });

      // const verified = (await mspService.verifySignature(
      //   client,
      //   message,
      //   signature,
      // )) as { token: string; user?: unknown };

      // client.setToken(verified.token);
      setMspAuth(address, session.token);

      return session;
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
