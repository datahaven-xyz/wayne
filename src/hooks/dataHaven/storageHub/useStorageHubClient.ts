import { useMemo } from 'react';
import { useWalletClient } from '@/hooks/chain/EVM/common';
import { useChainConfig } from '@/hooks/useChainConfig';
import {
  type StorageHubClientType,
  storageHubService,
} from '@/services/storageHubService';
import { createViemChain } from '@/utils/createChain';

export function useStorageHubClient(): StorageHubClientType | undefined {
  const chain = useChainConfig();
  const viemChain = createViemChain(chain);
  const walletClient = useWalletClient({ chainId: viemChain.id });

  const client = useMemo(() => {
    if (!walletClient.data || !chain || !viemChain) return undefined;

    return storageHubService.createClient(chain, walletClient.data);
  }, [chain, viemChain, walletClient]);

  return client;
}
