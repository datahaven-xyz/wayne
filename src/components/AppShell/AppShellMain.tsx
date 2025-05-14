import { AppShell as MantineAppShell } from '@mantine/core';
import type { JSX, ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

export const AppShellMain = ({ children }: Props): JSX.Element => {
  return <MantineAppShell.Main>{children}</MantineAppShell.Main>;
};
