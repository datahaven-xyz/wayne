import { useSession } from 'next-auth/react';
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

  const isLoading = status === 'loading' || !mounted;

  const clientAuthenticated =
    status === 'authenticated' &&
    Boolean(session?.address) &&
    Boolean(token) &&
    isConnected;

  // console.log(
  //   '\x1b[34m████████████████████▓▓▒▒░ useIsAuth.ts:25 ░▒▒▓▓████████████████████\x1b[0m',
  // );
  // console.log('* token = ');
  // console.log(token);
  // console.log(
  //   '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  // );
  // console.log(
  //   '\x1b[34m████████████████████▓▓▒▒░ useIsAuth.ts:25 ░▒▒▓▓████████████████████\x1b[0m',
  // );
  // console.log('* clientAuthenticated = ');
  // console.log(clientAuthenticated);
  // console.log(
  //   '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  // );

  const isAuth = isLoading ? isAuthSSR : clientAuthenticated;

  return { isAuthenticated: isAuth, isLoading };
}
