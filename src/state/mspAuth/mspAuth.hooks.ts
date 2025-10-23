import { useAtomValue, useSetAtom } from 'jotai/react';
import { useCallback } from 'react';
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

  return (token: string) => {
    setMspAuth({ ...selected, [key]: createMspAuthToken(token) });
  };
}

export function useMspAuthToken(): string | undefined {
  const auth = useMspAuth();
  const { key } = useChainConfig();

  return auth?.[key]?.token;
}

export function useMspAuthDisconnect() {
  const setMspAuth = useSetAtom(cleanedMspAuthAtom);
  const selected = useMspAuth();
  const { key } = useChainConfig();

  return useCallback(() => {
    const cloned = structuredClone(selected ?? {});
    delete cloned[key as keyof MspAuth];
    setMspAuth({ ...cloned });
  }, [setMspAuth, selected, key]);
}
