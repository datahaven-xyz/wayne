import type { MspClient } from '@storagehub-sdk/msp-client';
import { useQuery } from '@tanstack/react-query';
import { useChainConfig } from '@/hooks/useChainConfig';
import { mspService } from '@/services/mspService/mspService';
import { useMspAuthToken } from '@/state/mspAuth/mspAuth.hooks';

export function useMspClient(): MspClient | undefined {
  const chain = useChainConfig();
  const token = useMspAuthToken();

  const { data: client } = useQuery({
    queryKey: ['mspClient', chain.mspUrl, token ?? null],
    queryFn: async () => {
      const client = await mspService.createClient(chain.mspUrl);
      if (token) {
        client.setToken(token);
      }
      return client;
    },
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
    enabled: !!chain,
  });

  return client;
}
