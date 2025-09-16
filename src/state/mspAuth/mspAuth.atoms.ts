import { atom } from 'jotai';
import { atomWithStorage, loadable } from 'jotai/utils';

import { createCookieStorage } from '@/utils/cookieStorage';
import { key } from './mspAuth.constants';
import type { MspAuth } from './mspAuth.interfaces';

const cookieStorage = createCookieStorage<MspAuth>();

export const selectedMspAuthAtom = atomWithStorage<MspAuth>(
  key,
  {},
  cookieStorage,
);

export const loadableSelectedNetworkAtom = loadable(
  atom<Promise<MspAuth>>(async (get) => get(selectedMspAuthAtom)),
);
