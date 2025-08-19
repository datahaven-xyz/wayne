import { atomWithStorage } from 'jotai/utils';
import { ThemeKey } from '@/theme';

export const defaultTheme = ThemeKey.LIGHT;
export const localStorageThemeKey = 'selected-theme-key';

export const selectedThemeKeyAtom = atomWithStorage<ThemeKey>(
  localStorageThemeKey,
  defaultTheme,
);
