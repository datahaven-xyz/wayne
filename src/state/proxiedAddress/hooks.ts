import { useDidUpdate } from '@mantine/hooks';
import { useAtom, useSetAtom } from 'jotai';
import { useAccount } from 'wagmi';
import { useChainKey } from '@/hooks/useChainKey';
import {
  disableProxiedAddressAtom,
  enableProxiedAddressAtom,
  proxiedAddressAtom,
  setProxiedAddressAtom,
  toggleProxiedAddressAtom,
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
  const [state] = useAtom(proxiedAddressAtom);
  const enable = useSetAtom(enableProxiedAddressAtom);
  const disable = useSetAtom(disableProxiedAddressAtom);
  const toggle = useSetAtom(toggleProxiedAddressAtom);
  const setProxiedAddress = useSetAtom(setProxiedAddressAtom);
  const setState = useSetAtom(proxiedAddressAtom);
  const chainKey = useChainKey();
  const { isConnected } = useAccount();

  useDidUpdate(disable, [chainKey]);

  useDidUpdate(() => {
    setState({ isEnabled: false, proxiedAddress: '' });
  }, [isConnected, setState]);

  return {
    isEnabled: state.isEnabled,
    proxiedAddress: state.isEnabled ? state.proxiedAddress : '',
    enable,
    disable,
    toggle,
    setProxiedAddress,
  };
}
