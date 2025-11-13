import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useToken } from '@/state/tokens';

export function useIsAuth(isAuthSSR: boolean): boolean {
  const { isLoading: isLoadingToken, token } = useToken();
  const { isConnected, isLoading: isLoadingWallet } = useWallet();
  const isLoading = isLoadingToken || isLoadingWallet;

  return isLoading ? isAuthSSR : !!token && isConnected;
}
