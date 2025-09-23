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
  CreateBucketModal,
  createBucketModalId,
} from '@/components/modals/CreateBucketModal/CreateBucketModal';
import {
  FileInfoModal,
  fileInfoModalId,
} from '@/components/modals/FileInfoModal';
import {
  shareVaultModalId,
  VaultShareModal,
} from '@/components/modals/VaultShareModal';
import { resolver, theme } from '@/theme/theme';
import {
  AddFundsModal,
  addFundsModalId,
} from '../modals/AddFundsModal/AddFundsModal';

interface Props {
  children: ReactNode;
}

const modals = {
  [shareVaultModalId]: VaultShareModal,
  [fileInfoModalId]: FileInfoModal,
  [addFundsModalId]: AddFundsModal,
  [createBucketModalId]: CreateBucketModal,
};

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
      <ModalsProvider modals={modals}>{children}</ModalsProvider>
    </MProvider>
  );
}
