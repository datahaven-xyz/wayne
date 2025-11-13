import { useMounted } from '@mantine/hooks';
import { useSession } from 'next-auth/react';
import { useMemo } from 'react';
import { useAuthDisconnect } from '@/hooks/auth/useAuthDisconnect';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useToken } from '@/state/tokens';

export function useIsAuth(isAuthSSR: boolean): {
  isAuthenticated: boolean;
  isLoading: boolean;
} {
  useAuthDisconnect();
  const { isConnected, isLoading: isWalletLoading } = useWallet();
  const { data: session, status } = useSession();
  const token = useToken();
  const mounted = useMounted();

  const baseLoading = status === 'loading' || !mounted || isWalletLoading;

  const awaitingWalletOrToken =
    status === 'authenticated' &&
    Boolean(session?.address) &&
    (!isConnected || token === undefined);
  const isLoading = baseLoading || awaitingWalletOrToken;

  const hasValidSession = useMemo(
    () =>
      status === 'authenticated' && Boolean(session?.address) && isConnected,
    [status, session?.address, isConnected],
  );

  const isAuthenticated = useMemo(() => {
    if (isLoading) {
      return isAuthSSR;
    }
    return hasValidSession && !!token;
  }, [isLoading, isAuthSSR, hasValidSession, token]);

  return { isAuthenticated, isLoading };
}
