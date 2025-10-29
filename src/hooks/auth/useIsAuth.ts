import { useSession } from 'next-auth/react';
import { useEffect, useRef } from 'react';
import { useAuthDisconnect } from '@/hooks/auth/useAuthDisconnect';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useIsMounted } from '@/hooks/useIsMounted';
import { useMspAuthToken } from '@/state/mspAuth/mspAuth.hooks';

export function useIsAuth(isAuthSSR: boolean): {
  isAuthenticated: boolean;
  isLoading: boolean;
} {
  useAuthDisconnect();
  const {
    isConnected,
    isLoading: isWalletLoading,
    isDisconnected,
  } = useWallet();
  const { data: session, status } = useSession();
  const token = useMspAuthToken();
  const mounted = useIsMounted();

  // Keep track of the last authenticated state to prevent flickering during chain switches
  const wasAuthenticatedRef = useRef<boolean>(isAuthSSR);

  const isLoading = status === 'loading' || !mounted || isWalletLoading;

  // TODO: Temporary fix to avoid the flickering of the signin page. Delete isDisconnect
  const isStillConnected =
    status === 'authenticated' &&
    Boolean(session?.address) &&
    (isConnected || isDisconnected);

  // If we were previously authenticated and are still connected with a valid session,
  // maintain authentication state even if token is temporarily undefined during chain switch
  useEffect(() => {
    if (wasAuthenticatedRef.current) {
      wasAuthenticatedRef.current = true;
    } else if (!isLoading && !isStillConnected) {
      wasAuthenticatedRef.current = false;
    }
  }, [isLoading, isStillConnected]);

  // During chain switches, if we were authenticated and are still connected,
  // maintain authentication state even if token is temporarily undefined
  const isAuth = isLoading ? isAuthSSR : isStillConnected && !!token;

  console.log(`=================${isAuth}==============================`);
  // Debug logging
  console.log('isConnected', isConnected);
  console.log('isWalletLoading', isWalletLoading);
  console.log('isDisconnected', isDisconnected);
  console.log('session', session);
  console.log('status', status);
  console.log('token', token);
  console.log('mounted', mounted);
  console.log('wasAuthenticatedRef.current', wasAuthenticatedRef.current);
  console.log('isLoading', isLoading);
  console.log('isStillConnected', isStillConnected);
  console.log('isAuth', isAuth);
  console.log('isAuthSSR', isAuthSSR);
  console.log('===============================================');

  return { isAuthenticated: isAuth, isLoading };
}
