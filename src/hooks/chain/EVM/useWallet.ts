import type { AppKitNetwork } from '@reown/appkit/networks';
import {
  useAppKit,
  useAppKitAccount,
  useAppKitNetwork,
} from '@/hooks/chain/EVM/common';

interface UseWalletResult {
  openConnect: () => void;
  openAccount: () => void;
  address: string | undefined;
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

  return {
    openConnect,
    openAccount,
    address,
    isConnected,
    chainId,
    switchNetwork,
  };
}
