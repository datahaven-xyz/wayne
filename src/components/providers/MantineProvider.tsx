'use client';

import {
  localStorageColorSchemeManager,
  MantineProvider as MProvider,
} from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { NavigationProgress } from '@mantine/nprogress';
import type { ReactNode } from 'react';
import { resolver, theme } from '@/theme/theme';

interface Props {
  children: ReactNode;
}

export function MantineProvider({ children }: Props) {
  return (
    <MProvider
      theme={theme}
      cssVariablesResolver={resolver}
      defaultColorScheme="auto"
      colorSchemeManager={localStorageColorSchemeManager()}
    >
      <NavigationProgress stepInterval={1000} />
      <Notifications position={'top-right'} autoClose={10000} />
      {children}
    </MProvider>
  );
}
