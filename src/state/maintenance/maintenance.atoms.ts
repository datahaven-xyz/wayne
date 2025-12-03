import { atom } from 'jotai';
import { env } from '@/env.mjs';

export const maintenanceModeAtom = atom<boolean>(
  env.NEXT_PUBLIC_MAINTENANCE_MODE ?? false,
);
