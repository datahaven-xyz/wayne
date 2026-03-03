import { useDebouncedValue } from '@mantine/hooks';
import { useEffect, useEffectEvent } from 'react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useAddToken, useToken } from '@/state/tokens';

export function useIsAuth(isAuthSSR: boolean): boolean {
  const { isLoading, token } = useToken();
  const { isConnected, status } = useWallet();
  // Debounce the status to prevent rapid changes and some random "disconnect" status after "connecting" or "reconnecting".
  const [debouncedStatus] = useDebouncedValue(status, 1_000);

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useIsAuth.ts:12 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* token = ');
  console.log(token);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useIsAuth.ts:21 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* status = ');
  console.log(status);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  const addToken = useAddToken();
  const add = useEffectEvent(addToken);

  useEffect(() => {
    if (!isLoading && debouncedStatus === 'disconnected') {
      add('');
    }
  }, [isLoading, debouncedStatus]);

  return isLoading ||
    debouncedStatus === 'connecting' ||
    debouncedStatus === 'reconnecting'
    ? isAuthSSR
    : !!token && isConnected;
}
