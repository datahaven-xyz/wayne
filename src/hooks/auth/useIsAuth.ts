import { useSession } from 'next-auth/react';
import { useIsMounted } from '@/hooks/useIsMounted';
import { useSelectedChainKey } from '@/state/chain/chain.hooks';
import { useMspAuthToken } from '@/state/mspAuth/mspAuth.hooks';

export function useIsAuth(_isAuthSSR: boolean): {
  isAuthenticated: boolean;
  isLoading: boolean;
} {
  const { data: session, status } = useSession();
  const chainKey = useSelectedChainKey();
  const token = useMspAuthToken(chainKey);
  const mounted = useIsMounted();

  const isLoading = status === 'loading' || !mounted;
  const isAuth =
    status === 'authenticated' && Boolean(session?.address) && !!token;

  return { isAuthenticated: isAuth, isLoading };
}
