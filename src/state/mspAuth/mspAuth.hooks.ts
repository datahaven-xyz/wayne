import { useAtomValue, useSetAtom } from 'jotai/react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useChainConfig } from '@/hooks/useChainConfig';
import { useIsMounted } from '@/hooks/useIsMounted';
import { loadableMspAuthAtom, mspAuthAtom } from './mspAuth.atoms';
import type { MspAuth } from './mspAuth.interfaces';
import { createMspAuthToken } from './mspAuth.utils';

function useMspAuth(): MspAuth | undefined {
  const mounted = useIsMounted();
  const loadable = useAtomValue(loadableMspAuthAtom);

  if (!mounted || loadable.state !== 'hasData') {
    return undefined;
  }

  return loadable.data;
}

export function useMspAuthToken(): string | undefined {
  const { address } = useWallet();
  const auth = useMspAuth();
  const { key } = useChainConfig();

  if (!address) {
    return undefined;
  }
  return auth?.[key]?.[address]?.token;
}

export function useIsMspAuthValid(): boolean {
  const token = useMspAuthToken();
  return !!token;
}

export function useSetMspAuth() {
  const { key } = useChainConfig();
  const auth = useMspAuth();
  const setMspAuth = useSetAtom(mspAuthAtom);

  return (address: string, token: string) => {
    if (!auth || !address) {
      return;
    }

    const currentByChain = auth?.[key] ?? {};

    setMspAuth({
      ...auth,
      [key]: { ...currentByChain, [address]: createMspAuthToken(token) },
    });
  };
}
