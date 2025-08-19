'use client';

import {
  localStorageColorSchemeManager,
  MantineProvider as MProvider,
} from '@mantine/core';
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
import { defaultTheme, localStorageThemeKey } from '@/state/theme/theme.atoms';
import { resolver, theme } from '@/theme';

interface Props {
  children: ReactNode;
}

const modals = {
  [shareVaultModalId]: VaultShareModal,
  [fileInfoModalId]: FileInfoModal,
};

const colorSchemeManager = localStorageColorSchemeManager({
  key: localStorageThemeKey,
});

export function MantineProvider({ children }: Props) {
  return (
    <MProvider
      theme={theme}
      cssVariablesResolver={resolver}
      defaultColorScheme={defaultTheme}
      colorSchemeManager={colorSchemeManager}
    >
      <NavigationProgress stepInterval={1000} />
      <Notifications position={'top-right'} autoClose={10000} />
      <ModalsProvider modals={modals}>{children}</ModalsProvider>
    </MProvider>
  );
}
