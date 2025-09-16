import { useAtomValue, useSetAtom } from 'jotai/react';
import type { ChainKey } from '@/config/index';
import { useIsMounted } from '@/hooks/useIsMounted';
import {
  loadableSelectedNetworkAtom,
  selectedMspAuthAtom,
} from './mspAuth.atoms';
import type { MspAuth } from './mspAuth.interfaces';

export function useMspAuth(): MspAuth | undefined {
  const loadable = useAtomValue(loadableSelectedNetworkAtom);
  const mounted = useIsMounted();

  if (!mounted || loadable.state !== 'hasData') {
    return undefined;
  }

  return loadable.data;
}

export function useSetMspAuth() {
  const setMspAuth = useSetAtom(selectedMspAuthAtom);
  const selectedMspAuth = useAtomValue(selectedMspAuthAtom);

  return (token: string, chainKey: ChainKey) => {
    const newMspAuth = { ...selectedMspAuth, [chainKey]: token };
    setMspAuth({ ...selectedMspAuth, [chainKey]: token });
  };
}
