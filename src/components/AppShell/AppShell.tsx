'use client';

import { AppShell as MantineAppShell } from '@mantine/core';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { AppShellMain } from '@/components/AppShell/AppShellMain';
import { Header } from '@/components/AppShell/Header';
import { Navbar } from '@/components/AppShell/Navbar';
import { useIsAuth } from '@/hooks/auth/useIsAuth';
import bgImage from '@/images/background.png';
import { useMobileNavbar } from '@/state/mobileNavbar';

interface Props {
  children: ReactNode;
  isAuthenticated: boolean;
}

export function AppShell({ children, isAuthenticated: isAuthSSR }: Props) {
  const isAuthenticated = useIsAuth(isAuthSSR);
  const { isOpen } = useMobileNavbar();
  const pathname = usePathname();

  // Don't show AppShell on download and preview pages
  const shouldShowAppShell =
    !pathname?.includes('/download') && !pathname?.includes('/preview');

  // Show AppShell only when authenticated and not on download/preview pages
  if (!isAuthenticated || !shouldShowAppShell) {
    return <>{children}</>;
  }

  return (
    <MantineAppShell
      layout={'alt'}
      navbar={{
        width: 'var(--nav-width)',
        breakpoint: 'sm',
        collapsed: { mobile: !isOpen },
      }}
      header={{
        height: 'var(--header-height)',
      }}
      styles={{
        main: {
          background: `url(${bgImage.src}) no-repeat center bottom`,
          backgroundSize: '100vw 50%',
        },
        header: {
          backgroundColor: 'transparent',
        },
        navbar: {
          backgroundColor: 'transparent',
        },
      }}
    >
      <Header />
      <Navbar />
      <AppShellMain>{children}</AppShellMain>
    </MantineAppShell>
  );
}
