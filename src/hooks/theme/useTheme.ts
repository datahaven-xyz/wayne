import { useMantineColorScheme } from '@mantine/core';

export function useDappTheme() {
  const { setColorScheme, colorScheme } = useMantineColorScheme();

  return { setColorScheme, colorScheme };
}
