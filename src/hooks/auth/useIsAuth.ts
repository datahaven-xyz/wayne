import { useSession } from 'next-auth/react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useIsMounted } from '@/hooks/useIsMounted';
import { useSelectedChainKey } from '@/state/chain/chain.hooks';
import { useMspAuthToken } from '@/state/mspAuth/mspAuth.hooks';

export function useIsAuth(isAuthSSR: boolean): {
  isAuthenticated: boolean;
  isLoading: boolean;
} {
  const { isConnected } = useWallet();
  const { data: session, status } = useSession();
  const chainKey = useSelectedChainKey();
  const token = useMspAuthToken(chainKey);
  const mounted = useIsMounted();

  const isLoading = status === 'loading' || !mounted;
  const clientAuthenticated =
    status === 'authenticated' &&
    Boolean(session?.address) &&
    !!token &&
    isConnected;
  const isAuth = isLoading ? isAuthSSR : clientAuthenticated;

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useIsAuth.ts:20 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* clientAuthenticated = ');
  console.log(clientAuthenticated);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useIsAuth.ts:29 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* token = ');
  console.log(token);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  return { isAuthenticated: isAuth, isLoading };
}
