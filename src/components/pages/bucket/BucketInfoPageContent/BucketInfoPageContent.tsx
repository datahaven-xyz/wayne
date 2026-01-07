'use client';

import { Box, Group, Skeleton, Stack, Text } from '@mantine/core';
import { IconFolderPlus, IconUpload } from '@tabler/icons-react';
import { type JSX, useCallback } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { MainTitle } from '@/components/MainTitle';
import { openFileUploadModal } from '@/components/modals/FileUploadModal';
import { openNewFolderModal } from '@/components/modals/NewFolderModal';
import { PageLoader } from '@/components/PageLoader';
import { FileTable } from '@/components/pages/bucket/FileTable';
import { FileUploadInfo } from '@/components/pages/bucket/FileUploadInfo';
import { FolderBreadcrumbs } from '@/components/pages/bucket/FolderBreadcrumbs';
import { UpButton } from '@/components/UpButton/UpButton';
import { useBucket } from '@/hooks/dataHaven/msp/useDhSdk';
import { useFilesAndFolders } from '@/hooks/dataHaven/useFileAndVirtualFolders';
import { useAddVirtualFolderForBucket } from '@/state/virtualFolders/virtualFolders.hooks';
import { FileCardStack } from '../FileCardStack';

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
          fz={20}
          title={bucket?.name ?? 'Bucket'}
          tooltip={`Bucket info page for the bucket "${bucket?.name}"`}
        />
      )}

      <Stack gap="md">
        <Group justify="space-between">
          <Group>
            <UpButton />
            <FolderBreadcrumbs bucket={bucket} splittedPath={splittedPath} />
          </Group>

          <Group>
            <ActionButton
              leftSection={
                <Box pl={{ base: 'var(--mantine-spacing-xs)', sm: 0 }}>
                  <IconFolderPlus size={20} stroke={1.5} />
                </Box>
              }
              miw={0}
              px={8}
              onClick={() => {
                openNewFolderModal({
                  onSubmit: handleNewFolder,
                  currentLocation: path ?? '',
                });
              }}
              disabled={isLoading}
            >
              <Text visibleFrom="sm">New Folder</Text>
            </ActionButton>
            <ActionButton
              miw={{ base: 0, sm: 'calc(11.25rem * var(--mantine-scale))' }}
              px={8}
              leftSection={
                <Box pl={{ base: 'var(--mantine-spacing-xs)', sm: 0 }}>
                  <IconUpload size={20} stroke={1.5} />
                </Box>
              }
              onClick={() => openFileUploadModal(path, bucket!)}
              disabled={isLoading}
            >
              <Text visibleFrom="sm">Upload</Text>
            </ActionButton>
          </Group>
        </Group>
        {!files?.length && <FileUploadInfo />}
        {!!files.length && (
          <>
            <Box visibleFrom="md">
              <FileTable files={files} bucketId={id} />
            </Box>
            <Box hiddenFrom="md">
              <FileCardStack files={files} bucketId={id} />
            </Box>
          </>
        )}
      </Stack>
    </>
  );
};
