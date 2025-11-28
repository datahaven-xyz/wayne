import { useDidUpdate } from '@mantine/hooks';
import { useAtom } from 'jotai';
import { useCallback } from 'react';
import { useAccount } from 'wagmi';
import { useChainKey } from '@/hooks/useChainKey';
import {
  type ProxyAddress,
  proxiedAddressAtom,
} from '@/state/proxiedAddress/atoms';

interface UseProxiedAddress {
  isEnabled: boolean;
  proxiedAddress: string;
  enable: VoidFunction;
  disable: VoidFunction;
  toggle: VoidFunction;
  setProxiedAddress: (address: string) => void;
}

export function useProxiedAddress(): UseProxiedAddress {
  const [state, setState] = useAtom<ProxyAddress>(proxiedAddressAtom);
  const chainKey = useChainKey();
  const { isConnected } = useAccount();

  const enable = useCallback(() => {
    setState((prev) => ({ ...prev, isEnabled: true }));
  }, [setState]);

  const disable = useCallback(() => {
    setState((prev) => ({ ...prev, isEnabled: false }));
  }, [setState]);

  const toggle = useCallback(() => {
    setState((prev) => ({ ...prev, isEnabled: !prev.isEnabled }));
  }, [setState]);

  const setProxiedAddress = useCallback(
    (address: string) => {
      setState((prev) => ({
        ...prev,
        isEnabled: true,
        proxiedAddress: address,
      }));
    },
    [setState],
  );

  useDidUpdate(disable, [chainKey]);

  useDidUpdate(() => {
    setState({ isEnabled: false, proxiedAddress: '' });
  }, [isConnected]);

  return {
    isEnabled: state.isEnabled,
    proxiedAddress: state.isEnabled ? state.proxiedAddress : '',
    enable,
    disable,
    toggle,
    setProxiedAddress,
  };
}
