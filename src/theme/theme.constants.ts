import type { MantineColorScheme } from '@mantine/core';

type ThemeKeys = Readonly<
  Record<Uppercase<MantineColorScheme>, MantineColorScheme>
>;

export const THEME_KEYS: ThemeKeys = {
  AUTO: 'auto',
  LIGHT: 'light',
  DARK: 'dark',
};
