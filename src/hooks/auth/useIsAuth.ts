import { useSession } from 'next-auth/react';

export function useIsAuth(): boolean {
  const { data: session, status } = useSession();

  return status === 'authenticated' && Boolean(session?.address);
}
