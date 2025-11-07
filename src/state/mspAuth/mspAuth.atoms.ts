import { atom } from 'jotai';
import { atomWithStorage, loadable } from 'jotai/utils';
import { createCookieStorage } from '@/utils/cookieStorage';
import { MSP_AUTH_KEY } from './mspAuth.constants';
import type { MspAuth } from './mspAuth.interfaces';
import { cleanupExpiredTokens } from './mspAuth.utils';

// Use longer cookie expiry to accommodate multiple tokens with different expiry times
// Set to a day to ensure we don't lose valid tokens due to cookie expiry
const cookieStorage = createCookieStorage<MspAuth>(24 * 60 * 60 * 1000);

export const mspAuthAtom = atomWithStorage<MspAuth>(
  MSP_AUTH_KEY,
  {},
  cookieStorage,
  {
    getOnInit: true,
  },
);

export const loadableMspAuthAtom = loadable(
  atom(async (get) => {
    const auth = await get(mspAuthAtom);

    return cleanupExpiredTokens(auth);
  }),
);
