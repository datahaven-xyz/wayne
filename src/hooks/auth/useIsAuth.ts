import { useMounted } from '@mantine/hooks';
import { useEffect, useEffectEvent } from 'react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useAddToken, useToken } from '@/state/tokens';

export function useIsAuth(isAuthSSR: boolean): boolean {
  const isMounted = useMounted();
  const { isLoading: isLoadingToken, token } = useToken();
  const { isConnected, isLoading: isLoadingWallet, status } = useWallet();
  const isLoading = !isMounted || isLoadingToken || isLoadingWallet;

  useEffect(() => {
    if (!token) return;
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ useIsAuth.ts:13 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* token = ', token);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );
  }, [token]);

  const addToken = useAddToken();
  const add = useEffectEvent(addToken);

  useEffect(() => {
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ useIsAuth.ts:28 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* isLoading = ', isLoading);
    console.log('* status = ', status);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );
    if (!isLoading && status === 'disconnected') {
      console.log(
        '\x1b[41m████████████████████▓▓▒▒░ useIsAuth.ts:17 ░▒▒▓▓████████████████████\x1b[0m',
      );
      add('');
    }
  }, [isLoading, status]);

  return isLoading ? isAuthSSR : !!token && isConnected;
}
