'use client';

import { resolver, theme } from '@/theme';
import { MantineProvider as MProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { NavigationProgress } from '@mantine/nprogress';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export function MantineProvider({ children }: Props) {
  return (
    <MProvider
      theme={theme}
      cssVariablesResolver={resolver}
      defaultColorScheme={'light'}
    >
      <NavigationProgress stepInterval={1000} />
      <Notifications position={'bottom-right'} autoClose={20000} />
      {children}
    </MProvider>
  );
}
