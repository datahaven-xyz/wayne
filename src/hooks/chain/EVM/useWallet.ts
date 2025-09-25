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
}

export function useWallet(): UseWalletResult {
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();
  const { chainId } = useAppKitNetwork();

  const openConnect = () => open({ view: 'Connect' });
  const openAccount = () => open({ view: 'Account' });

  return { openConnect, openAccount, address, isConnected, chainId };
}
