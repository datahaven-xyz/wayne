import type { MspClient } from '@storagehub-sdk/msp-client';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { mspService } from '@/services/dhSdkService';
import { useSelectedChainKey } from '@/state/chain/chain.hooks';
import { useMspAuthToken } from '@/state/mspAuth/mspAuth.hooks';

export function useMspClient(): MspClient | undefined {
  const chainKey = useSelectedChainKey();
  const token = useMspAuthToken(chainKey);

  const { data: client } = useQuery({
    queryKey: ['mspClient', chainKey],
    queryFn: () => mspService.createClient('http://127.0.0.1:8080'),
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
  });

  console.log(Object.keys(client ?? {}));

  useEffect(() => {
    // biome-ignore lint/suspicious/noExplicitAny: for now there is no possibility to check if there is a token
    if (client && !(client as any)?.token && token) {
      client?.setToken(token);
    }
  }, [client, token]);

  return client;
}
