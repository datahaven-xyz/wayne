import { useMounted } from '@mantine/hooks';
import { useAtomValue } from 'jotai';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useChainConfig } from '@/hooks/useChainConfig';
import { loadableTokenAtomsByChainKey } from './tokens.atoms';
import { isTokenValid } from './tokens.utils';

export function useToken(): {
  isLoading: boolean;
  token: string | undefined;
} {
  const { key } = useChainConfig();
  const { address } = useWallet();
  const isMounted = useMounted();
  const loadable = useAtomValue(loadableTokenAtomsByChainKey[key]);

  if (
    !isMounted ||
    !address ||
    loadable.state !== 'hasData' ||
    !loadable.data
  ) {
    return { isLoading: true, token: undefined };
  }

  if (!isTokenValid(loadable.data, address)) {
    return { isLoading: false, token: undefined };
  }

  return { isLoading: false, token: loadable.data };
}

export function useIsTokenValid(): boolean {
  const { token } = useToken();

  return !!token;
}
