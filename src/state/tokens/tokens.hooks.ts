import { useMounted } from '@mantine/hooks';
import { useAtomValue, useSetAtom } from 'jotai';
import { useCallback } from 'react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useChainConfig } from '@/hooks/useChainConfig';
import { addTokenAtom, loadableTokenAtomsByChainKey } from './tokens.atoms';
import { isTokenValid } from './tokens.utils';

export function useToken(): {
  isLoading: boolean;
  token: string | undefined;
} {
  const { key } = useChainConfig();
  const { address } = useWallet();
  const isMounted = useMounted();
  const loadable = useAtomValue(loadableTokenAtomsByChainKey[key]);

  if (!isMounted || loadable.state === 'loading') {
    return { isLoading: true, token: undefined };
  }

  if (!address || loadable.state === 'hasError') {
    return { isLoading: false, token: undefined };
  }

  const { isValid } = isTokenValid(loadable.data, address);

  if (!isValid) {
    return { isLoading: false, token: undefined };
  }

  return { isLoading: false, token: loadable.data };
}

export function useAddToken(): (token: string) => void {
  const { key } = useChainConfig();
  const set = useSetAtom(addTokenAtom);

  return useCallback(
    (token: string) => set({ chainKey: key, token }),
    [key, set],
  );
}

export function useIsTokenValid(): boolean {
  const { token } = useToken();

  return !!token;
}
