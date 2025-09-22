import { StorageHubClient } from '@storagehub-sdk/core';
import { useMemo } from 'react';
import { useWalletClient } from '@/hooks/EVM/common';
import { useChain } from '@/hooks/useChain';
import { createViemChain } from '@/utils/createChain';

export function useStorageHubClient(): StorageHubClient | undefined {
  const chain = useChain();
  const viemChain = createViemChain(chain);
  const walletClient = useWalletClient({ chainId: viemChain.id });

  const client = useMemo(() => {
    if (!walletClient.data || !chain || !viemChain) return undefined;

    return new StorageHubClient({
      rpcUrl: chain.http,
      chain: viemChain,
      walletClient: walletClient.data,
    });
  }, [chain, viemChain, walletClient]);

  return client;
}
