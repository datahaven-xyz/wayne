import { atomWithStorage } from 'jotai/utils';
import { ThemeKey } from '@/theme';

export const defaultTheme = ThemeKey.LIGHT;

export const selectedThemeKeyAtom = atomWithStorage<ThemeKey>(
  'selected-theme-key',
  defaultTheme,
);
