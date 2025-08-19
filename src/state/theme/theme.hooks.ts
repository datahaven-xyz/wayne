import { useAtomValue, useSetAtom } from 'jotai/react';
import type { ThemeKey } from '@/theme';
import { defaultTheme, selectedThemeKeyAtom } from './theme.atoms';

export function useSelectedTheme(): ThemeKey {
  const storedKey = useAtomValue(selectedThemeKeyAtom);

  return storedKey || defaultTheme;
}

export function useSetTheme(): (key: ThemeKey) => void {
  const setThemeKey = useSetAtom(selectedThemeKeyAtom);

  return (key: ThemeKey) => {
    setThemeKey(key);
  };
}
