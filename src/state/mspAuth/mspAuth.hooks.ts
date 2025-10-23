import { useAtomValue, useSetAtom } from 'jotai/react';
import { useCallback } from 'react';
import { useChainKeyParam } from '@/hooks/useChainParam';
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
  const chainKey = useChainKeyParam();

  return (token: string) => {
    setMspAuth({ ...selected, [chainKey]: createMspAuthToken(token) });
  };
}

export function useMspAuthToken(): string | undefined {
  const auth = useMspAuth();
  const chainKey = useChainKeyParam();

  return auth?.[chainKey]?.token;
}

export function useMspAuthDisconnect() {
  const setMspAuth = useSetAtom(cleanedMspAuthAtom);
  const selected = useMspAuth();
  const chainKey = useChainKeyParam();

  return useCallback(() => {
    const cloned = structuredClone(selected ?? {});
    delete cloned[chainKey];
    setMspAuth({ ...cloned });
  }, [setMspAuth, selected, chainKey]);
}
