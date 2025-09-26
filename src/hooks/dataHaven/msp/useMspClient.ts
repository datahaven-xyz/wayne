import type { MspClient } from '@storagehub-sdk/msp-client';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useChainConfig } from '@/hooks/useChainConfig';
import { mspService } from '@/services/mspService';
import { useSelectedChainKey } from '@/state/chain/chain.hooks';
import { useMspAuthToken } from '@/state/mspAuth/mspAuth.hooks';

export function useMspClient(): MspClient | undefined {
  const chain = useChainConfig();
  const key = useSelectedChainKey(); // this is because the stagenet is now TESTNET
  const token = useMspAuthToken(key);

  const { data: client } = useQuery({
    queryKey: ['mspClient', chain.mspUrl],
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

  useEffect(() => {
    // biome-ignore lint/suspicious/noExplicitAny: for now there is no possibility to check if there is a token
    if (client && !(client as any)?.token && token) {
      client?.setToken(token);
    }
  }, [client, token]);

  return client;
}
