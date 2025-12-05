import { atom } from 'jotai';
import { env } from '@/env.mjs';

export const maintenanceModeChainKeysAtom = atom<string[]>(
  env.NEXT_PUBLIC_MAINTENANCE_MODE ?? [],
);
