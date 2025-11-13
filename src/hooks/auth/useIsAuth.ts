import { useMounted } from '@mantine/hooks';
import { useEffect, useEffectEvent } from 'react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useAddToken, useToken } from '@/state/tokens';

export function useIsAuth(isAuthSSR: boolean): boolean {
  const isMounted = useMounted();
  const { isLoading: isLoadingToken, token } = useToken();
  const { isConnected, isLoading: isLoadingWallet, status } = useWallet();
  const isLoading = !isMounted || isLoadingToken || isLoadingWallet;

  const addToken = useAddToken();
  const add = useEffectEvent(addToken);

  useEffect(() => {
    if (!isLoading && status === 'disconnected') {
      add('');
    }
  }, [isLoading, status]);

  return isLoading ? isAuthSSR : !!token && isConnected;
}
