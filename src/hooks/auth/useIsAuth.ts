import { useSession } from 'next-auth/react';
import { useMemo } from 'react';
import { useAuthDisconnect } from '@/hooks/auth/useAuthDisconnect';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useIsMounted } from '@/hooks/useIsMounted';
import { useMspAuthToken } from '@/state/mspAuth/mspAuth.hooks';

export function useIsAuth(isAuthSSR: boolean): {
  isAuthenticated: boolean;
  isLoading: boolean;
} {
  useAuthDisconnect();
  const { isConnected, isLoading: isWalletLoading } = useWallet();
  const { data: session, status } = useSession();
  const token = useMspAuthToken();
  const mounted = useIsMounted();

  // Determine if we're still in a loading state
  const baseLoading = status === 'loading' || !mounted || isWalletLoading;
  // If NextAuth session is authenticated but wallet or token is not ready yet, treat as loading
  const awaitingWalletOrToken =
    status === 'authenticated' &&
    Boolean(session?.address) &&
    (!isConnected || token === undefined);
  const isLoading = baseLoading || awaitingWalletOrToken;

  // Check if we have a valid authenticated session with wallet connection
  const hasValidSession = useMemo(
    () =>
      status === 'authenticated' && Boolean(session?.address) && isConnected,
    [status, session?.address, isConnected],
  );

  // If loading, use SSR value; otherwise use computed client value
  const isAuthenticated = useMemo(() => {
    if (isLoading) {
      return isAuthSSR;
    }
    return hasValidSession && !!token;
  }, [isLoading, isAuthSSR, hasValidSession, token]);

  console.log('=== useIsAuth DEBUG ===');
  console.log('status:', status);
  console.log('mounted:', mounted);
  console.log('isWalletLoading:', isWalletLoading);
  console.log('baseLoading:', baseLoading);
  console.log('awaitingWalletOrToken:', awaitingWalletOrToken);
  console.log('isConnected:', isConnected);
  console.log('session?.address:', session?.address);
  console.log('hasToken:', !!token);
  console.log('token:', token ? 'exists' : 'undefined');
  console.log('hasValidSession:', hasValidSession);
  console.log('isLoading:', isLoading);
  console.log('isAuthSSR:', isAuthSSR);
  console.log('isAuthenticated:', isAuthenticated);
  console.log('======================');

  return { isAuthenticated, isLoading };
}
