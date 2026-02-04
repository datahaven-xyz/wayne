'use client';

import {
  type AccountState,
  type ConnectedWalletInfo,
  useWalletInfo,
} from '@reown/appkit/react';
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
  walletInfo: ConnectedWalletInfo | undefined;
}

export function useWallet(): UseWalletResult {
  const { open } = useAppKit();
  const { address, isConnected, status } = useAppKitAccount();
  const { chainId } = useAppKitNetwork();
  const { walletInfo } = useWalletInfo();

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
    walletInfo,
  };
}
