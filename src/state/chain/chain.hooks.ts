import { useAtomValue, useSetAtom } from 'jotai/react';
import type { ChainKey } from '@/config/config.constants';
import { defaultChain, selectedChainKeyAtom } from './chain.atoms';

export function useSelectedChain(): ChainKey {
  const storedKey = useAtomValue(selectedChainKeyAtom);

  return storedKey || defaultChain;
}

export function useSetChain(): (key: ChainKey) => void {
  const setChainKey = useSetAtom(selectedChainKeyAtom);

  return (key: ChainKey) => {
    setChainKey(key);
  };
}
