'use client';

import {
  localStorageColorSchemeManager,
  MantineProvider as MProvider,
} from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { NavigationProgress } from '@mantine/nprogress';
import type { ReactNode } from 'react';
import { UploadProgressOverlay } from '@/components/UploadProgressOverlay/UploadProgressOverlay';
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
      <Notifications position={'bottom-right'} autoClose={5000} />
      <UploadProgressOverlay />
      {children}
    </MProvider>
  );
}
