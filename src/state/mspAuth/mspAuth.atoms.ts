import { atom } from 'jotai';
import { atomWithStorage, loadable } from 'jotai/utils';
import { createCookieStorage } from '@/utils/cookieStorage';
import { mspAuthCookieKey } from './mspAuth.constants';
import type { MspAuth } from './mspAuth.interfaces';

const cookieStorage = createCookieStorage<MspAuth>();

export const selectedMspAuthAtom = atomWithStorage<MspAuth>(
  mspAuthCookieKey,
  {},
  cookieStorage,
  { getOnInit: true },
);

export const loadableSelectedMspAuthAtom = loadable(
  atom<Promise<MspAuth>>(async (get) => get(selectedMspAuthAtom) as MspAuth),
);
