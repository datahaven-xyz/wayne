'use client';

import { Box, Group, Skeleton, Stack } from '@mantine/core';
import { useDebouncedCallback } from '@mantine/hooks';
import { IconFolderDown, IconUpload } from '@tabler/icons-react';
import { type JSX, useCallback, useEffect } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { BackButton } from '@/components/BackButton/BackButton';
import { MainTitle } from '@/components/MainTitle';
import { openFileUploadModal } from '@/components/modals/FileUploadModal';
import { openNewFolderModal } from '@/components/modals/NewFolderModal';
import { PageLoader } from '@/components/PageLoader';
import { FileTable } from '@/components/pages/bucket/FileTable';
import { FolderBreadcrumbs } from '@/components/pages/bucket/FolderBreadcrumbs';
import { useBucket } from '@/hooks/dataHaven/msp/useDhSdk';
import { useFileAndVirtualFolders } from '@/hooks/dataHaven/useFileAndVirtualFolders';
import {
  usePendingFiles,
  useResolvePendingFiles,
} from '@/state/pendingFiles/pendingFiles.hooks';
import { useAddVirtualFolderForBucket } from '@/state/virtualFolders/virtualFolders.hooks';

type Props = {
  id: string;
  splittedPath?: string[];
};

export const BucketInfoPageContent = ({
  id,
  splittedPath,
}: Props): JSX.Element => {
  const path = splittedPath?.join('/');
  const { data: bucket, isLoading: isBucketLoading } = useBucket(id);
  const {
    files,
    isLoading: isFilesLoading,
    refetch,
  } = useFileAndVirtualFolders(id, path);
  const pendingFiles = usePendingFiles();

  const resolvePendingFiles = useResolvePendingFiles();
  const refetchAfterTimeout = useDebouncedCallback(() => refetch(), 15_000);

  const setVirtualFolder = useAddVirtualFolderForBucket(id);
  const isLoading = isBucketLoading || isFilesLoading;

  const handleNewFolder = useCallback(
    (folderName: string) => {
      setVirtualFolder(path ?? '', folderName);
    },
    [setVirtualFolder, path],
  );

  useEffect(() => {
    resolvePendingFiles(files ?? []);
  }, [files, resolvePendingFiles]);

  useEffect(() => {
    if (pendingFiles) {
      refetchAfterTimeout();
    }
  }, [pendingFiles, refetchAfterTimeout]);

  return isFilesLoading ? (
    <PageLoader />
  ) : (
    <>
      {isBucketLoading ? (
        <Box mb={'lg'}>
          <Skeleton height={44} width={320} radius="md" />
        </Box>
      ) : (
        <MainTitle
          title={bucket?.name ?? 'Bucket'}
          tooltip={`Bucket info page for the bucket "${bucket?.name}"`}
        />
      )}

      <Stack gap="md">
        <Group justify="space-between">
          <BackButton />
          <Group>
            <ActionButton
              leftSection={<IconFolderDown size={20} stroke={1.5} />}
              onClick={() => {
                openNewFolderModal({
                  onSubmit: handleNewFolder,
                  currentLocation: path ?? '',
                });
              }}
              disabled={isLoading}
            >
              New Folder
            </ActionButton>
            <ActionButton
              leftSection={<IconUpload size={20} stroke={1.5} />}
              onClick={() => openFileUploadModal(path, bucket!)}
              disabled={isLoading}
            >
              Upload
            </ActionButton>
          </Group>
        </Group>
        <FolderBreadcrumbs bucket={bucket} splittedPath={splittedPath} />
        {files && (
          <FileTable pendingFiles={pendingFiles} files={files} bucketId={id} />
        )}
      </Stack>
    </>
  );
};
