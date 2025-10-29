import { useAtomValue, useSetAtom } from 'jotai/react';
import { useCallback } from 'react';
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

export function useMspAuthDisconnect() {
  const { address } = useWallet();
  const setMspAuth = useSetAtom(cleanedMspAuthAtom);
  const selected = useMspAuth();
  const { key } = useChainConfig();

  return useCallback(() => {
    if (!address) {
      return;
    }
    const cloned = structuredClone(selected ?? {});
    const byChain = cloned[key as keyof MspAuth] as
      | Record<string, unknown>
      | undefined;
    if (!byChain) {
      return;
    }
    delete byChain[address];
    if (Object.keys(byChain).length === 0) {
      delete cloned[key as keyof MspAuth];
    } else {
      // reassign to ensure new reference for Jotai
      (cloned as Record<string, unknown>)[key] = { ...byChain };
    }
    setMspAuth({ ...cloned });
  }, [setMspAuth, selected, key, address]);
}
