'use client';

import { ModalsProvider as MantineModalsProvider } from '@mantine/modals';
import type { ReactNode } from 'react';
import {
  BucketInfoModal,
  bucketInfoModalId,
} from '@/components/modals/BucketInfoModal';
import {
  CreateBucketModal,
  createBucketModalId,
} from '@/components/modals/CreateBucketModal';
import {
  FileInfoModal,
  fileInfoModalId,
} from '@/components/modals/FileInfoModal';
import {
  FilePreviewModal,
  filePreviewModalId,
} from '@/components/modals/FilePreviewModal/FilePreviewModal';
import {
  FileUploadModal,
  fileUploadModalId,
} from '@/components/modals/FileUploadModal';
import {
  NewFolderModal,
  newFolderModalId,
} from '@/components/modals/NewFolderModal';
import {
  AddFundsModal,
  addFundsModalId,
} from '../modals/AddFundsModal/AddFundsModal';
import {
  CookieConsentModal,
  cookieConsentModalId,
} from '../modals/CookieConsentModal';
import { TermsModal, termsModalId } from '../modals/TermsModal/TermsModal';

interface Props {
  children: ReactNode;
}

const modals = {
  [bucketInfoModalId]: BucketInfoModal,
  [fileInfoModalId]: FileInfoModal,
  [filePreviewModalId]: FilePreviewModal,
  [addFundsModalId]: AddFundsModal,
  [createBucketModalId]: CreateBucketModal,
  [fileUploadModalId]: FileUploadModal,
  [newFolderModalId]: NewFolderModal,
  [termsModalId]: TermsModal,
  [cookieConsentModalId]: CookieConsentModal,
};

export function ModalsProvider({ children }: Props) {
  return (
    <MantineModalsProvider modals={modals}>{children}</MantineModalsProvider>
  );
}
