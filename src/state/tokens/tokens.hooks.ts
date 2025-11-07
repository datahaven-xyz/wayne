import { useAtomValue, useSetAtom } from 'jotai/react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useChainConfig } from '@/hooks/useChainConfig';
import { setTokenAtom, tokensAtom } from './tokens.atoms';

export function useMspAuthToken(): string | undefined {
  const { key } = useChainConfig();
  const { address } = useWallet();
  const tokens = useAtomValue(tokensAtom);

  if (!address) {
    return undefined;
  }
  return tokens?.[key]?.[address]?.token;
}

export function useIsMspTokenValid(): boolean {
  const token = useMspAuthToken();

  return !!token;
}

export function useSetMspToken() {
  const { key } = useChainConfig();
  const setToken = useSetAtom(setTokenAtom);

  return (address: string, token: string) => {
    setToken({ chainKey: key, address, token });
  };
}
