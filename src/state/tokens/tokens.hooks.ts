import { useAtomValue } from 'jotai';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useChainConfig } from '@/hooks/useChainConfig';
import { useIsMounted } from '@/hooks/useIsMounted';
import { loadableTokenAtomsByChainKey } from './tokens.atoms';
import { isTokenValid } from './tokens.utils';

export function useToken(): string | undefined {
  const { key } = useChainConfig();
  const mounted = useIsMounted();
  const { address } = useWallet();
  const loadable = useAtomValue(loadableTokenAtomsByChainKey[key]);

  if (!mounted || loadable.state !== 'hasData' || !loadable.data) {
    return undefined;
  }

  if (!isTokenValid(loadable.data, address)) {
    return undefined;
  }

  return loadable.data;
}

export function useIsTokenValid(): boolean {
  const token = useToken();

  return !!token;
}
