'use client';

import { useDebouncedValue } from '@mantine/hooks';
import type { AccountState } from '@reown/appkit/react';
import type { Address } from 'viem';
import {
  useAppKit,
  useAppKitAccount,
  useAppKitNetwork,
} from '@/hooks/chain/EVM/common';

interface UseWalletResult {
  openConnect: () => void;
  openAccount: () => void;
  openChains: () => void;
  address: Address | undefined;
  isConnected: boolean;
  isDisconnected: boolean;
  isLoading: boolean;
  chainId: string | number | undefined;
  status: AccountState['status'];
}

export function useWallet(): UseWalletResult {
  const { open } = useAppKit();
  const { address, isConnected, status: accountStatus } = useAppKitAccount();
  const { chainId } = useAppKitNetwork();
  // Debounce the status to prevent rapid changes and some random "disconnect" status after "connecting" or "reconnecting".
  const [status] = useDebouncedValue(accountStatus, 1_000);

  const openConnect = () => open({ view: 'Connect' });
  const openAccount = () => open({ view: 'Account' });
  const openChains = () => open({ view: 'Networks' });

  return {
    openConnect,
    openAccount,
    openChains,
    isLoading: status === 'connecting' || status === 'reconnecting',
    isDisconnected: status === 'disconnected',
    address: address as Address | undefined,
    isConnected,
    chainId,
    status,
  };
}
