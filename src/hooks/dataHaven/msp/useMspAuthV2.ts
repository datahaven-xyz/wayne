import { useMutation } from '@tanstack/react-query';
import { useWalletClient } from 'wagmi';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';
import { mspService } from '@/services/mspService/mspService';
import { useSetMspAuth } from '@/state/mspAuth/mspAuth.hooks';

interface UseMspAuthResult {
  signIn: () => Promise<{ token: string; user?: unknown } | undefined>;
  isSigning: boolean;
  error: unknown;
  data: { token: string; user?: unknown } | undefined;
}

export function useMspAuthV2(): UseMspAuthResult {
  const client = useMspClient();
  const setMspAuth = useSetMspAuth();
  const { address, isConnected } = useWallet();
  const chain = useChainConfig();
  const { errorNotification } = useMspNotifications();
  const { data: walletClient } = useWalletClient({ chainId: chain.id });

  const mutation = useMutation({
    mutationKey: ['mspAuth', address, chain.id],
    mutationFn: async () => {
      if (!client) throw new Error('MSP client not ready');
      if (!isConnected || !address) throw new Error('Wallet not connected');
      if (!chain.id) throw new Error('Missing chainId');
      if (!walletClient) throw new Error('Missing walletClient');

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

      await mspService.authenticate(client, walletClient);

      // client.setToken(verified.token);
      // setMspAuth(verified.token);

      // return verified;
    },
    onError: (error) => {
      console.error(error);
      errorNotification({
        action: MSP_ACTIONS.AUTH,
        message: error.message,
      });
    },
  });

  return {
    signIn: mutation.mutateAsync,
    isSigning: mutation.isPending,
    error: mutation.error,
    data: mutation.data,
  };
}
