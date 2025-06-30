'use client';

import { AppShell as MantineAppShell } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import type { ReactNode } from 'react';
import { AppShellMain } from '@/components/AppShell/AppShellMain';
import { Header } from '@/components/AppShell/Header';
import { Navbar } from '@/components/AppShell/Navbar';

interface Props {
  children: ReactNode;
}

export function AppShell({ children }: Props) {
  const [opened, { toggle }] = useDisclosure();

  return (
    <MantineAppShell
      navbar={{
        width: 300,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
    >
      <Header opened={opened} toggle={toggle} />
      <Navbar />
      <AppShellMain>{children}</AppShellMain>
    </MantineAppShell>
  );
}
