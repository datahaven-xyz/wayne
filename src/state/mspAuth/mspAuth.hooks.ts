import { useAtomValue, useSetAtom } from 'jotai/react';
import type { ChainKey } from '@/config/config.constants';
import { useIsMounted } from '@/hooks/useIsMounted';
import {
  loadableSelectedMspAuthAtom,
  mspAuthByChainAtom,
  safeSelectedMspAuthAtom,
  selectedMspAuthAtom,
} from './mspAuth.atoms';
import type { MspAuth } from './mspAuth.interfaces';

export function useMspAuth(): MspAuth | undefined {
  const mounted = useIsMounted();
  const loadable = useAtomValue(loadableSelectedMspAuthAtom);

  if (!mounted || loadable.state !== 'hasData') {
    return undefined;
  }

  return loadable.data;
}

export function useSetMspAuth() {
  const setMspAuth = useSetAtom(selectedMspAuthAtom);
  const selected = useAtomValue(safeSelectedMspAuthAtom);

  return (token: string, chainKey: ChainKey) => {
    setMspAuth({ ...selected, [chainKey]: token });
  };
}

export function useMspAuthToken(chainKey: ChainKey): string | undefined {
  const auth = useMspAuth();
  return auth?.[chainKey];
}

export function useSetMspAuthToken(chainKey: ChainKey) {
  return useSetAtom(mspAuthByChainAtom(chainKey));
}
