import { useAtomValue } from 'jotai';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useChainConfig } from '@/hooks/useChainConfig';
import { useIsMounted } from '@/hooks/useIsMounted';
import { decodeJwt } from '@/utils/jwt/jwt';
import { loadableTokenAtomsByChainKey } from './tokens.atoms';

export function useToken(): string | undefined {
  const { key } = useChainConfig();
  const mounted = useIsMounted();
  const { address } = useWallet();
  const loadable = useAtomValue(loadableTokenAtomsByChainKey[key]);

  if (!mounted || loadable.state !== 'hasData' || !loadable.data) {
    return undefined;
  }

  const decoded = decodeJwt<{ address: string }>(loadable.data);

  if (decoded?.address !== address) {
    return undefined;
  }

  return loadable.data;
}

export function useIsTokenValid(): boolean {
  const token = useToken();

  return !!token;
}
