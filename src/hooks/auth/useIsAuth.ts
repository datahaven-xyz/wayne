import { useSession } from 'next-auth/react';
import { useChain } from '@/hooks/useChain';
import { useMspAuthToken } from '@/state/mspAuth/mspAuth.hooks';

export function useIsAuth(): boolean {
  const { data: session, status } = useSession();
  const chain = useChain();
  const token = useMspAuthToken(chain?.key);

  return status === 'authenticated' && Boolean(session?.address) && !!token;
}
