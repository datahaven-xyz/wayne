import { useAtomValue, useSetAtom } from 'jotai/react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useChainConfig } from '@/hooks/useChainConfig';
import { useIsMounted } from '@/hooks/useIsMounted';
import {
  cleanedMspAuthAtom,
  createMspAuthToken,
  loadableMspAuthAtom,
} from './mspAuth.atoms';
import type { MspAuth } from './mspAuth.interfaces';

function useMspAuth(): MspAuth | undefined {
  const mounted = useIsMounted();
  const loadable = useAtomValue(loadableMspAuthAtom);

  if (!mounted || loadable.state !== 'hasData') {
    return undefined;
  }

  return loadable.data;
}

export function useSetMspAuth() {
  const setMspAuth = useSetAtom(cleanedMspAuthAtom);
  const selected = useMspAuth();
  const { key } = useChainConfig();

  return (address: string | undefined, token: string) => {
    if (!address) {
      return;
    }
    const currentByChain = selected?.[key] ?? {};
    setMspAuth({
      ...selected,
      [key]: { ...currentByChain, [address]: createMspAuthToken(token) },
    });
  };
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
