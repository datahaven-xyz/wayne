import { useAtomValue, useSetAtom } from 'jotai/react';
import type { ChainKey } from '@/config/index';
import { useIsMounted } from '@/hooks/useIsMounted';
import {
  loadableSelectedMspAuthAtom,
  mspAuthByChainAtom,
  safeSelectedMspAuthAtom,
  selectedMspAuthAtom,
} from './mspAuth.atoms';
import type { MspAuth } from './mspAuth.interfaces';

export function useMspAuth(): MspAuth | undefined {
  const loadable = useAtomValue(loadableSelectedMspAuthAtom);
  const mounted = useIsMounted();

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

// Fine-grained per-chain hooks
export function useMspAuthToken(chainKey: ChainKey): string | undefined {
  return useAtomValue(mspAuthByChainAtom(chainKey));
}

export function useSetMspAuthToken(chainKey: ChainKey) {
  return useSetAtom(mspAuthByChainAtom(chainKey));
}
