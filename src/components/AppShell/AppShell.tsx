'use client';

import { AppShellMain } from '@/components/AppShell/AppShellMain';
import { Header } from '@/components/AppShell/Header';
import { Navbar } from '@/components/AppShell/Navbar';
import { AppShell as MantineAppShell } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export function AppShell({ children }: Props) {
  const [opened, { toggle }] = useDisclosure();

  return (
    <MantineAppShell
      header={{ height: 60 }}
      navbar={{
        width: 300,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      padding="md"
      withBorder={false}
      styles={{
        navbar: {
          backgroundColor: 'var(--mantine-color-other-background-color)',
        },
        header: {
          backgroundColor: 'var(--mantine-color-other-background-color)',
        },
      }}
    >
      <Header opened={opened} toggle={toggle} />
      <Navbar />
      <AppShellMain>{children}</AppShellMain>
    </MantineAppShell>
  );
}
