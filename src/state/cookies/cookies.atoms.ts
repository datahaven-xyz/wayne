import { atomWithStorage } from 'jotai/utils';

const STORAGE_KEY = 'cookies_accepted';

export const cookiesAcceptedAtom = atomWithStorage<string | false | undefined>(
  STORAGE_KEY,
  undefined,
);
