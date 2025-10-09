'use client';

import { Box, Group, Skeleton, Stack } from '@mantine/core';
import type { FileEntry } from '@storagehub-sdk/msp-client';
import { IconFolderDown, IconUpload } from '@tabler/icons-react';
import { type JSX, useCallback, useEffect, useState } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { BackButton } from '@/components/BackButton/BackButton';
import { MainTitle } from '@/components/MainTitle';
import { openFileUploadModal } from '@/components/modals/FileUploadModal';
import { openNewFolderModal } from '@/components/modals/NewFolderModal';
import { PageLoader } from '@/components/PageLoader';
import { BucketFileTable } from '@/components/pages/bucket/BucketFileTable';
import { useBucket } from '@/hooks/dataHaven/msp/useDhSdk';
import { useFileList } from '@/hooks/dataHaven/msp/useFileList';
import { useSetVirtualFolder } from '@/state/virtualFolders/virtualFolders.hooks';

type Props = {
  id: string;
  path?: string;
};

export const BucketInfoPageContent = ({ id, path }: Props): JSX.Element => {
  const { data: bucket, isLoading: isBucketLoading } = useBucket(id);
  const { data: files, isLoading: isFilesLoading } = useFileList(id, path);
  const [localFiles, setLocalFiles] = useState<FileEntry[]>(files ?? []);

  const setVirtualFolder = useSetVirtualFolder(id);

  useEffect(() => {
    if (files?.length) {
      setLocalFiles(files ?? []);
    }
  }, [files]);

  const isLoading = isBucketLoading || isFilesLoading;

  const handleNewFolder = useCallback(
    (folderName: string) => {
      setLocalFiles((prev) => [{ name: folderName, type: 'folder' }, ...prev]);
      setVirtualFolder(path ?? '', folderName);
    },
    [setVirtualFolder, path],
  );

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
          title={path ? path : (bucket?.name ?? 'Bucket')}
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
        {localFiles && <BucketFileTable files={localFiles} />}
      </Stack>
    </>
  );
};
