import { useAppKit, useAppKitAccount } from '@reown/appkit/react';

interface UseWalletResult {
  openConnect: () => void;
  openAccount: () => void;
  address: string | undefined;
  isConnected: boolean;
}

export function useWallet(): UseWalletResult {
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();

  const openConnect = () => open({ view: 'Connect' });
  const openAccount = () => open({ view: 'Account' });

  return { openConnect, openAccount, address, isConnected };
}
