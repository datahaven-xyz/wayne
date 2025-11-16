import { useDebouncedValue } from '@mantine/hooks';
import { useEffect, useEffectEvent } from 'react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useAddToken, useToken } from '@/state/tokens';

export function useIsAuth(isAuthSSR: boolean): boolean {
  const { isLoading, token } = useToken();
  const { isConnected, status } = useWallet();
  // Debounce the status to prevent rapid changes and some random "disconnect" status after "connecting" or "reconnecting".
  const [debouncedStatus] = useDebouncedValue(status, 1_000);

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
