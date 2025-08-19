'use client';

import { MantineProvider as MProvider } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { Notifications } from '@mantine/notifications';
import { NavigationProgress } from '@mantine/nprogress';
import type { ReactNode } from 'react';
import {
  FileInfoModal,
  fileInfoModalId,
} from '@/components/modals/FileInfoModal';
import {
  shareVaultModalId,
  VaultShareModal,
} from '@/components/modals/VaultShareModal';
import { useSelectedTheme } from '@/state/theme/theme.hooks';
import { resolver, theme } from '@/theme';

interface Props {
  children: ReactNode;
}

const modals = {
  [shareVaultModalId]: VaultShareModal,
  [fileInfoModalId]: FileInfoModal,
};

export function MantineProvider({ children }: Props) {
  const themeKey = useSelectedTheme();

  return (
    <MProvider
      theme={theme}
      cssVariablesResolver={resolver}
      defaultColorScheme={themeKey === 'system' ? 'auto' : themeKey}
    >
      <NavigationProgress stepInterval={1000} />
      <Notifications position={'top-right'} autoClose={10000} />
      <ModalsProvider modals={modals}>{children}</ModalsProvider>
    </MProvider>
  );
}
