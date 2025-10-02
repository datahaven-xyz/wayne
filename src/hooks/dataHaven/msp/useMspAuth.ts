import { useMutation } from '@tanstack/react-query';
import { useChainId, useSignMessage } from 'wagmi';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { mspService } from '@/services/mspService';
import { useSetMspAuth } from '@/state/mspAuth/mspAuth.hooks';

interface UseMspAuthResult {
  signIn: () => Promise<{ token: string; user?: unknown } | undefined>;
  isSigning: boolean;
  error: unknown;
  data: { token: string; user?: unknown } | undefined;
}

export function useMspAuth(): UseMspAuthResult {
  const client = useMspClient();
  const setMspAuth = useSetMspAuth();
  const { address, isConnected } = useWallet();
  const chainId = useChainId();
  const { signMessageAsync } = useSignMessage();

  const mutation = useMutation({
    mutationKey: ['mspAuth', address, chainId],
    mutationFn: async () => {
      if (!client) throw new Error('MSP client not ready');
      if (!isConnected || !address) throw new Error('Wallet not connected');
      if (!chainId) throw new Error('Missing chainId');

      const { message } = (await mspService.getNonce(
        client,
        address,
        Number(chainId),
      )) as { message: string };

      const signature = await signMessageAsync({ message });

      const verified = (await mspService.verifySignature(
        client,
        message,
        signature,
      )) as { token: string; user?: unknown };

      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ useMspAuth.ts:43 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* verified = ');
      console.log(verified);
      console.log(
        '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
      );

      client.setToken(verified.token);
      setMspAuth(verified.token);

      return verified;
    },
  });

  return {
    signIn: mutation.mutateAsync,
    isSigning: mutation.isPending,
    error: mutation.error,
    data: mutation.data,
  };
}
