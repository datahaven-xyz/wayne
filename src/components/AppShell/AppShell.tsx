'use client';

import { AppShell as MantineAppShell } from '@mantine/core';
import type { ReactNode } from 'react';
import { AppShellMain } from '@/components/AppShell/AppShellMain';
import { Header } from '@/components/AppShell/Header';
import { Navbar } from '@/components/AppShell/Navbar';
import { MaintenanceBanner } from '@/components/MaintenanceBanner/MaintenanceBanner';
import { useIsAuth } from '@/hooks/auth/useIsAuth';
import { useIsDark } from '@/hooks/theme/useIsDark';
import bgImage from '@/images/background.png';
import darkBgImage from '@/images/background-dark.png';
import { useMobileNavbar } from '@/state/mobileNavbar';

interface Props {
  children: ReactNode;
  isAuthenticated: boolean;
}

export function AppShell({ children, isAuthenticated: isAuthSSR }: Props) {
  const isAuthenticated = useIsAuth(isAuthSSR);
  const { isOpen } = useMobileNavbar();
  const isDarkMode = useIsDark();
  const backgroundImage = isDarkMode ? darkBgImage.src : bgImage.src;
  const backgroundSize = isDarkMode ? '100vw 70%' : '100vw 50%';

  // Show AppShell only when authenticated
  if (!isAuthenticated) {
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
          backgroundImage: `url(${backgroundImage})`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center bottom',
          backgroundSize,
        },
        header: {
          backgroundColor: 'var(--mantine-color-other-background-color)',
          zIndex: 100,
        },
        navbar: {
          backgroundColor: 'transparent',
        },
      }}
    >
      <Header />
      <Navbar />
      <AppShellMain>
        <MaintenanceBanner />
        {children}
      </AppShellMain>
    </MantineAppShell>
  );
}
