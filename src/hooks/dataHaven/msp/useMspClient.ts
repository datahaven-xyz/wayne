import type { MspClient, Session } from '@storagehub-sdk/msp-client';
import { useQuery } from '@tanstack/react-query';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useChainConfig } from '@/hooks/useChainConfig';
import { mspService } from '@/services/mspService';
import { useToken } from '@/state/tokens';

export function useMspClient(): MspClient | null | undefined {
  const chain = useChainConfig();
  const { address } = useWallet();
  const { token, isLoading } = useToken();

  const sessionProvider = async (): Promise<Session> => {
    return {
      token: token ?? '',
      user: {
        address: address ?? '',
      },
    };
  };

  const { data: client } = useQuery({
    queryKey: ['mspClient', chain.mspUrl, token ?? null, address ?? null],
    queryFn: async () => {
      const client = await mspService.createClient(
        chain.mspUrl,
        sessionProvider,
      );

      return client;
    },
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
    enabled: !!chain && !isLoading,
  });

  return client;
}
