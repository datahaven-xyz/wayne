import { useAtomValue } from 'jotai/react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useChainConfig } from '@/hooks/useChainConfig';
import { tokensAtom } from './tokens.atoms';
import { getToken } from './tokens.utils';

export function useMspAuthToken(): string | undefined {
  const { key } = useChainConfig();
  const { address } = useWallet();
  const tokens = useAtomValue(tokensAtom);

  if (!address) {
    return undefined;
  }

  return getToken(tokens, key, address);
}

export function useIsMspTokenValid(): boolean {
  const token = useMspAuthToken();

  return !!token;
}
