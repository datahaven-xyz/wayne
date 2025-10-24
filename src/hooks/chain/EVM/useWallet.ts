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
  openChains: () => void;
  address: Address | undefined;
  isConnected: boolean;
  chainId: string | number | undefined;
  switchNetwork: (network: AppKitNetwork) => void;
}

export function useWallet(): UseWalletResult {
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();
  const { chainId, switchNetwork } = useAppKitNetwork();

  const openConnect = () => open({ view: 'Connect' });
  const openAccount = () => open({ view: 'Account' });
  const openChains = () => open({ view: 'Networks' });

  return {
    openConnect,
    openAccount,
    openChains,
    address: address as Address | undefined,
    isConnected,
    chainId,
    switchNetwork,
  };
}
