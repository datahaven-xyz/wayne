import { useSession } from 'next-auth/react';
import { useRef } from 'react';
import { useAuthDisconnect } from '@/hooks/auth/useAuthDisconnect';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useIsMounted } from '@/hooks/useIsMounted';
import { useMspAuthToken } from '@/state/mspAuth/mspAuth.hooks';

export function useIsAuth(isAuthSSR: boolean): {
  isAuthenticated: boolean;
  isLoading: boolean;
} {
  useAuthDisconnect();
  const { isConnected } = useWallet();
  const { data: session, status } = useSession();
  const token = useMspAuthToken();
  const mounted = useIsMounted();

  // Keep track of the last authenticated state to prevent flickering during chain switches
  const lastAuthenticatedRef = useRef<boolean>(isAuthSSR);

  const isLoading = status === 'loading' || !mounted;

  const clientAuthenticated =
    status === 'authenticated' &&
    Boolean(session?.address) &&
    Boolean(token) &&
    isConnected;

  // If we were previously authenticated and are still connected with a valid session,
  // maintain authentication state even if token is temporarily undefined during chain switch
  const wasAuthenticated = lastAuthenticatedRef.current;
  const isStillConnected =
    status === 'authenticated' && Boolean(session?.address) && isConnected;

  // Update the ref when we have a definitive authenticated state
  if (clientAuthenticated) {
    lastAuthenticatedRef.current = true;
  } else if (!isLoading && !isStillConnected) {
    // Only update to false if we're not loading and not still connected
    lastAuthenticatedRef.current = false;
  }

  // During chain switches, if we were authenticated and are still connected,
  // maintain authentication state even if token is temporarily undefined
  const isAuth = isLoading
    ? isAuthSSR
    : clientAuthenticated || (wasAuthenticated && isStillConnected && !token);

  return { isAuthenticated: isAuth, isLoading };
}
