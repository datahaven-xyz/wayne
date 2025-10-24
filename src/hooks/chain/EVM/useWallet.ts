import type { AppKitNetwork } from '@reown/appkit/networks';
import type { Address } from 'viem';
import {
  useAppKit,
  useAppKitAccount,
  useAppKitNetwork,
} from '@/hooks/chain/EVM/common';

interface UseWalletResult {
  openConnect: () => void;
  openAccount: () => void;
  address: Address | undefined;
  isConnected: boolean;
  isDisconnected: boolean;
  isLoading: boolean;
  chainId: string | number | undefined;
  switchNetwork: (network: AppKitNetwork) => void;
}

export function useWallet(): UseWalletResult {
  const { open } = useAppKit();
  const { address, isConnected, status } = useAppKitAccount();
  const { chainId, switchNetwork } = useAppKitNetwork();
  console.log('status', status);

  const openConnect = () => open({ view: 'Connect' });
  const openAccount = () => open({ view: 'Account' });

  return {
    openConnect,
    openAccount,
    isLoading: status === 'connecting' || status === 'reconnecting',
    isDisconnected: status === 'disconnected',
    address: address as Address | undefined,
    isConnected,
    chainId,
    switchNetwork,
  };
}
