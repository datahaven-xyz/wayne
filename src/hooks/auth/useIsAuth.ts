import { useSession } from 'next-auth/react';
import { useAuthDisconnect } from '@/hooks/auth/useAuthDisconnect';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useIsMounted } from '@/hooks/useIsMounted';
import { useSelectedChainKey } from '@/state/chain/chain.hooks';
import { useMspAuthToken } from '@/state/mspAuth/mspAuth.hooks';

export function useIsAuth(isAuthSSR: boolean): {
  isAuthenticated: boolean;
  isLoading: boolean;
} {
  useAuthDisconnect();
  const { isConnected } = useWallet();
  const { data: session, status } = useSession();
  const chainKey = useSelectedChainKey();
  const token = useMspAuthToken(chainKey);
  const mounted = useIsMounted();

  const isLoading = status === 'loading' || !mounted;

  const clientAuthenticated =
    status === 'authenticated' &&
    Boolean(session?.address) &&
    Boolean(token) &&
    isConnected;

  const isAuth = isLoading ? isAuthSSR : clientAuthenticated;

  return { isAuthenticated: isAuth, isLoading };
}
