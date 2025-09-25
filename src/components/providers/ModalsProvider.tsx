'use client';

import { ModalsProvider as MantineModalsProvider } from '@mantine/modals';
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

export function ModalsProvider({ children }: Props) {
  return (
    <MantineModalsProvider modals={modals}>{children}</MantineModalsProvider>
  );
}
