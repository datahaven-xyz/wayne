'use client';

import { Box, Group, Stack, Text } from '@mantine/core';
import { useClipboard } from '@mantine/hooks';
import { IconFolderPlus, IconShare, IconUpload } from '@tabler/icons-react';
import { Activity, type JSX, useCallback } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { ActionIcon } from '@/components/ActionIcon';
import { openFileUploadModal } from '@/components/modals/FileUploadModal';
import { openNewFolderModal } from '@/components/modals/NewFolderModal';
import { NotFoundPage } from '@/components/NotFoundPage';
import { PageLoader } from '@/components/PageLoader';
import { FileTable } from '@/components/pages/bucket/FileTable';
import { FileUploadInfo } from '@/components/pages/bucket/FileUploadInfo';
import { FolderBreadcrumbs } from '@/components/pages/bucket/FolderBreadcrumbs';
import { UpButton } from '@/components/UpButton/UpButton';
import { useBucket } from '@/hooks/dataHaven/msp/useDhSdk';
import { useFilesAndFolders } from '@/hooks/dataHaven/useFileAndVirtualFolders';
import {
  NOTIFICATION_COLORS,
  useDappNotifications,
} from '@/hooks/notifications/useNotifications';
import { useChainKey } from '@/hooks/useChainKey';
import { useAddVirtualFolderForBucket } from '@/state/virtualFolders/virtualFolders.hooks';
import type { HexString } from '@/types/hex';
import { FileCardStack } from '../FileCardStack';

type Props = {
  id: HexString;
  splittedPath?: string[];
  isReadOnly?: boolean;
};

export const BucketInfoPageContent = ({
  id,
  splittedPath,
  isReadOnly = false,
}: Props): JSX.Element => {
  const path = splittedPath?.join('/');
  const { data: bucket, isLoading: isBucketLoading } = useBucket(id, {
    skipAuth: isReadOnly,
  });
  const shouldFetchFiles = Boolean(bucket);
  const { files, isLoading: isFilesLoading } = useFilesAndFolders(id, path, {
    enabled: shouldFetchFiles,
    skipAuth: isReadOnly,
  });
  const setVirtualFolder = useAddVirtualFolderForBucket(id);
  const chainKey = useChainKey();
  const { copy } = useClipboard({ timeout: 500 });
  const { showNotification } = useDappNotifications();
  const isLoading = isBucketLoading || isFilesLoading;

  const handleShare = useCallback(() => {
    const shareUrl = new URL(
      `/share/${chainKey}/buckets/${id}${path ? `/${path}` : ''}`,
      window.location.origin,
    ).toString();

    copy(shareUrl);
    showNotification({
      title: 'Link copied',
      message: 'Share URL copied to clipboard.',
      color: NOTIFICATION_COLORS.SUCCESS,
    });
  }, [chainKey, id, path, copy, showNotification]);

  const handleNewFolder = useCallback(
    (folderName: string) => {
      setVirtualFolder(path ?? '', folderName);
    },
    [setVirtualFolder, path],
  );

  if (isLoading) {
    return <PageLoader />;
  }

  if (!bucket) {
    return (
      <NotFoundPage
        title="Bucket not found"
        description="We searched the network but couldn’t locate this bucket. It may have been removed or the ID is incorrect."
        actionHref={`/${chainKey}/buckets`}
        actionLabel="Back to buckets"
      >
        <Text c="dimmed" fz="sm">
          Bucket ID: {id}
        </Text>
      </NotFoundPage>
    );
  }

  return (
    <Stack gap="md">
      <Group justify="space-between">
        <Group>
          <UpButton />
          <FolderBreadcrumbs
            bucket={bucket}
            splittedPath={splittedPath}
            isReadOnly={isReadOnly}
          />
        </Group>

        <Group>
          <Activity mode={isReadOnly ? 'hidden' : 'visible'}>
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
          </Activity>
          <ActionIcon
            size="input-md"
            tooltipLabel="Share bucket"
            aria-label="Share bucket"
            onClick={handleShare}
            disabled={isLoading || !bucket.isPublic}
          >
            <IconShare size={20} stroke={1.5} />
          </ActionIcon>
        </Group>
      </Group>
      {!files?.length && <FileUploadInfo />}
      {!!files.length && (
        <>
          <Box visibleFrom="md">
            <FileTable files={files} bucketId={id} isReadOnly={isReadOnly} />
          </Box>
          <Box hiddenFrom="md">
            <FileCardStack
              files={files}
              bucketId={id}
              isReadOnly={isReadOnly}
            />
          </Box>
        </>
      )}
    </Stack>
  );
};
