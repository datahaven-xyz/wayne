import type { MspClient } from '@storagehub-sdk/msp-client';
import { useMutation } from '@tanstack/react-query';
import { useChainId, useSignMessage } from 'wagmi';
import { useWallet } from '@/hooks/wallet/useWallet';
import { mspService } from '@/services/dhSdkService';
import { useMspClient } from './useDhSdk';

export interface UseMspAuthResult {
  signIn: () => Promise<{ token: string; user?: unknown } | undefined>;
  isSigning: boolean;
  error: unknown;
  data: { token: string; user?: unknown } | undefined;
}

export function useMspAuth(): UseMspAuthResult {
  const client = useMspClient() as MspClient | undefined;

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useMspAuth.ts:18 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* client = ');
  console.log(client);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  const { address, isConnected } = useWallet();
  const chainId = useChainId();
  const { signMessageAsync } = useSignMessage();

  const mutation = useMutation({
    mutationKey: ['mspAuth', address, chainId],
    mutationFn: async () => {
      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ useMspAuth.ts:25 ░▒▒▓▓████████████████████\x1b[0m',
      );
      if (!client) throw new Error('MSP client not ready');
      if (!isConnected || !address) throw new Error('Wallet not connected');
      if (!chainId) throw new Error('Missing chainId');

      const { message } = (await mspService.getNonce(
        client,
        address,
        Number(chainId),
      )) as { message: string };

      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ useMspAuth.ts:35 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* message = ');
      console.log(message);
      console.log(
        '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
      );

      const signature = await signMessageAsync({ message });

      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ useMspAuth.ts:48 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* signature = ');
      console.log(signature);
      console.log(
        '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
      );

      const verified = (await mspService.verifySignature(
        client,
        message,
        signature,
      )) as { token: string; user?: unknown };

      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ useMspAuth.ts:64 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* verified = ');
      console.log(verified);
      console.log(
        '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
      );

      client.setToken(verified.token);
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
