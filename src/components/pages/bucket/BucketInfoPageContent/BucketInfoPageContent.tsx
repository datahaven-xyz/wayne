'use client';

import { Box, Group, Skeleton, Stack } from '@mantine/core';
import { IconFolderDown, IconUpload } from '@tabler/icons-react';
import { type JSX, useCallback } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { BackButton } from '@/components/BackButton/BackButton';
import { MainTitle } from '@/components/MainTitle';
import { openFileUploadModal } from '@/components/modals/FileUploadModal';
import { openNewFolderModal } from '@/components/modals/NewFolderModal';
import { PageLoader } from '@/components/PageLoader';
import { FileTable } from '@/components/pages/bucket/FileTable';
import { FileUploadInfo } from '@/components/pages/bucket/FileUploadInfo';
import { FolderBreadcrumbs } from '@/components/pages/bucket/FolderBreadcrumbs';
import { useBucket } from '@/hooks/dataHaven/msp/useDhSdk';
import { useFilesAndFolders } from '@/hooks/dataHaven/useFileAndVirtualFolders';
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
  const { files, isLoading: isFilesLoading } = useFilesAndFolders(id, path);
  const setVirtualFolder = useAddVirtualFolderForBucket(id);
  const isLoading = isBucketLoading || isFilesLoading;

  const handleNewFolder = useCallback(
    (folderName: string) => {
      setVirtualFolder(path ?? '', folderName);
    },
    [setVirtualFolder, path],
  );

  if (isLoading) {
    return <PageLoader />;
  }

  return (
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
        {!files?.length && <FileUploadInfo />}
        {!!files.length && <FileTable files={files} bucketId={id} />}
      </Stack>
    </>
  );
};
