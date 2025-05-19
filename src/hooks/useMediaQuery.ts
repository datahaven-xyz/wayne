import { useMantineTheme } from '@mantine/core';
import { useMediaQuery as useMantineMediaQuery } from '@mantine/hooks';

export function useMediaQuery() {
  const { breakpoints } = useMantineTheme();

  const base = useMantineMediaQuery(`(max-width: ${breakpoints.xs})`);
  const xs = useMantineMediaQuery(`(min-width: ${breakpoints.xs})`);
  const sm = useMantineMediaQuery(`(min-width: ${breakpoints.sm})`);
  const md = useMantineMediaQuery(`(min-width: ${breakpoints.md})`);
  const lg = useMantineMediaQuery(`(min-width: ${breakpoints.lg})`);
  const xl = useMantineMediaQuery(`(min-width: ${breakpoints.xl})`);
  const xxl = useMantineMediaQuery('(min-width: 1800px)');

  return { base, xs, sm, md, lg, xl, xxl };
}
