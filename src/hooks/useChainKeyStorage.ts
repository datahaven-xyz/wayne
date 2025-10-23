import { useLocalStorage } from '@mantine/hooks';

const CHAIN_KEY_STORAGE_KEY = 'selected-chain-key';

export function useChainKeyStorage(): {
  chainKey: string;
  setChainKey: (val: string | ((prevState: string) => string)) => void;
} {
  const [chainKey, setChainKey] = useLocalStorage<string>({
    key: CHAIN_KEY_STORAGE_KEY,
  });

  return { chainKey, setChainKey };
}
