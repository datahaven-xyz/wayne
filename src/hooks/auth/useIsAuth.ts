import { useSession } from 'next-auth/react';
import { useSelectedChainKey } from '@/state/chain/chain.hooks';
import { useMspAuthToken } from '@/state/mspAuth/mspAuth.hooks';

export function useIsAuth(): boolean {
  const { data: session, status } = useSession();
  const chainKey = useSelectedChainKey();
  const token = useMspAuthToken(chainKey);

  return status === 'authenticated' && Boolean(session?.address) && !!token;
}
