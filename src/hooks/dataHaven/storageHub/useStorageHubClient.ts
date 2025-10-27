import { useMemo } from 'react';
import { useDappWalletClient } from '@/hooks/chain/EVM/useDappWalletClient';
import { useChainConfig } from '@/hooks/useChainConfig';
import {
  type StorageHubClientType,
  storageHubService,
} from '@/services/storageHubService';

export function useStorageHubClient(): StorageHubClientType | undefined {
  const chain = useChainConfig();
  const { walletClient } = useDappWalletClient();

  const client = useMemo(() => {
    if (!walletClient || !chain) {
      console.log('useStorageHubClient: walletClient = ', walletClient);
      console.log('useStorageHubClient: chain = ', chain);
      return undefined;
    }

    return storageHubService.createClient(chain, walletClient);
  }, [chain, walletClient]);

  return client;
}
