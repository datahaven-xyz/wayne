'use client';

import { AppShell as MantineAppShell } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import type { ReactNode } from 'react';
import { AppShellMain } from '@/components/AppShell/AppShellMain';
import { Header } from '@/components/AppShell/Header';
import { Navbar } from '@/components/AppShell/Navbar';
import { useIsAuth } from '@/hooks/auth/useIsAuth';

interface Props {
  children: ReactNode;
  isAuthenticated: boolean;
}

export function AppShell({ children, isAuthenticated: isAuthSSR }: Props) {
  const [opened, { toggle }] = useDisclosure();
  const isAuthenticatedOnClient = useIsAuth();

  const isUserAuthenticated = isAuthSSR || isAuthenticatedOnClient;

  // Show AppShell only when authenticated
  if (!isUserAuthenticated) {
    return <>{children}</>;
  }

  return (
    <MantineAppShell
      layout={'alt'}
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
