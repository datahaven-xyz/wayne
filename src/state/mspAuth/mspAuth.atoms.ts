import { atom } from 'jotai';
import { atomWithStorage, loadable } from 'jotai/utils';
import { createCookieStorage } from '@/utils/cookieStorage';
import { mspAuthCookieKey } from './mspAuth.constants';
import type { MspAuth } from './mspAuth.interfaces';

// MSP Auth tokens expire in 5 hours (5 * 60 * 60 * 1000 = 18,000,000ms)
const cookieStorage = createCookieStorage<MspAuth>(5 * 60 * 60 * 1000);

export const selectedMspAuthAtom = atomWithStorage<MspAuth>(
  mspAuthCookieKey,
  {},
  cookieStorage,
  { getOnInit: true },
);

export const loadableSelectedMspAuthAtom = loadable(
  atom<Promise<MspAuth>>(async (get) => get(selectedMspAuthAtom) as MspAuth),
);
