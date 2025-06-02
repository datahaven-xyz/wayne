'use client';

import {
  FileInfoModal,
  fileInfoModalId,
} from '@/components/modals/FileInfoModal';
import {
  VaultShareModal,
  shareVaultModalId,
} from '@/components/modals/VaultShareModal';
import { resolver, theme } from '@/theme';
import { MantineProvider as MProvider } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { Notifications } from '@mantine/notifications';
import { NavigationProgress } from '@mantine/nprogress';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

const modals = {
  [shareVaultModalId]: VaultShareModal,
  [fileInfoModalId]: FileInfoModal,
};

export function MantineProvider({ children }: Props) {
  return (
    <MProvider
      theme={theme}
      cssVariablesResolver={resolver}
      defaultColorScheme={'light'}
    >
      <NavigationProgress stepInterval={1000} />
      <Notifications position={'top-right'} autoClose={10000} />
      <ModalsProvider modals={modals}>{children}</ModalsProvider>
    </MProvider>
  );
}
