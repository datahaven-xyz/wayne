import { useAtomValue, useSetAtom } from 'jotai/react';
import type { ChainKey } from '@/config/config.constants';
import { useIsMounted } from '@/hooks/useIsMounted';
import {
  loadableSelectedMspAuthAtom,
  selectedMspAuthAtom,
} from './mspAuth.atoms';
import type { MspAuth } from './mspAuth.interfaces';

function useMspAuth(): MspAuth | undefined {
  const mounted = useIsMounted();
  const loadable = useAtomValue(loadableSelectedMspAuthAtom);

  if (!mounted || loadable.state !== 'hasData') {
    return undefined;
  }

  return loadable.data;
}

export function useSetMspAuth() {
  const setMspAuth = useSetAtom(selectedMspAuthAtom);
  const selected = useMspAuth();

  return (token: string, chainKey: ChainKey) => {
    setMspAuth({ ...selected, [chainKey]: token });
  };
}

export function useMspAuthToken(chainKey: ChainKey): string | undefined {
  const auth = useMspAuth();
  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ mspAuth.hooks.ts:32 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* chainKey = ');
  console.log(chainKey);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );
  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ mspAuth.hooks.ts:32 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* auth = ');
  console.log(auth);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );
  return auth?.[chainKey];
}
