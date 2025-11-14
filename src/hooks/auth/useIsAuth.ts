import { useDebouncedValue, useMounted } from '@mantine/hooks';
import { useEffect, useEffectEvent } from 'react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useAddToken, useToken } from '@/state/tokens';

export function useIsAuth(isAuthSSR: boolean): boolean {
  const isMounted = useMounted();
  const { isLoading: isLoadingToken, token } = useToken();
  const { isConnected, isLoading: isLoadingWallet, status } = useWallet();
  const isLoading = !isMounted || isLoadingToken || isLoadingWallet;
  const [debouncedStatus] = useDebouncedValue(status, 300);

  const addToken = useAddToken();
  const add = useEffectEvent(addToken);

  useEffect(() => {
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ useIsAuth.ts:28 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* isLoading = ', isLoading);
    console.log('* debouncedStatus = ', debouncedStatus);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );
    if (!isLoading && debouncedStatus === 'disconnected') {
      console.log(
        '\x1b[41m████████████████████▓▓▒▒░ useIsAuth.ts:17 ░▒▒▓▓████████████████████\x1b[0m',
      );
      add('');
    }
  }, [isLoading, debouncedStatus]);

  return isLoading ? isAuthSSR : !!token && isConnected;
}
