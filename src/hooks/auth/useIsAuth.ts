import { useEffect, useEffectEvent } from 'react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useAddToken, useToken } from '@/state/tokens';

export function useIsAuth(isAuthSSR: boolean): boolean {
  const { isLoading: isLoadingToken, token } = useToken();
  const { isConnected, isLoading: isLoadingWallet, status } = useWallet();
  const isLoading = isLoadingToken || isLoadingWallet;

  const addToken = useAddToken();
  const add = useEffectEvent(addToken);

  useEffect(() => {
    if (status === 'disconnected') {
      add('');
    }
  }, [status]);

  return isLoading ? isAuthSSR : !!token && isConnected;
}
