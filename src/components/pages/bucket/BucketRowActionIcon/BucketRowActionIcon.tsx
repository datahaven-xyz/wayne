'use client';

import { ActionIcon, Menu } from '@mantine/core';
import { useClipboard, useDebouncedCallback } from '@mantine/hooks';
import {
  IconDotsVertical,
  IconInfoCircle,
  IconShare,
  IconTrash,
} from '@tabler/icons-react';
import { Activity, type JSX, useState } from 'react';
import { openBucketInfoModal } from '@/components/modals/BucketInfoModal';
import { RowLoader } from '@/components/RowLoader';
import { useBucketList } from '@/hooks/dataHaven/msp/useDhSdk';
import { useDeleteBucket } from '@/hooks/dataHaven/storageHub/useDeleteBucket';
import {
  NOTIFICATION_COLORS,
  useDappNotifications,
} from '@/hooks/notifications/useNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';
import type { DappBucket } from '@/services/mspService/types';
import { useMaintenanceMode } from '@/state/maintenance/maintenance.hooks';

type Props = {
  bucket: DappBucket;
  isReadOnly?: boolean;
};

export const BucketRowActionIcon = ({
  bucket,
  isReadOnly = false,
}: Props): JSX.Element => {
  const [loading, setLoading] = useState(false);
  const { key } = useChainConfig();
  const { showNotification } = useDappNotifications();
  const { refetch } = useBucketList();
  const isMaintenanceMode = useMaintenanceMode();
  const { copy } = useClipboard({ timeout: 500 });

  const refetchAfterTimeout = useDebouncedCallback(() => refetch(), 15_000);

  const { deleteBucket, isLoading: isDeletingBucket } = useDeleteBucket({
    bucketId: bucket.bucketId,
    onSuccess: () => {
      refetch();
      refetchAfterTimeout();
    },
    onCalled: () => {
      if (!loading) {
        setLoading(true);
      }
    },
  });

  if (loading) {
    return <RowLoader />;
  }

  const onShareMenuClick = () => {
    const shareUrl = new URL(
      `/share/${key}/buckets/${bucket.bucketId}`,
      window.location.origin,
    ).toString();

    copy(shareUrl);
    showNotification({
      title: 'Link copied',
      message: 'Share URL copied to clipboard.',
      color: NOTIFICATION_COLORS.SUCCESS,
    });
  };

  return (
    <Menu shadow={'md'} position={'left-start'}>
      <Menu.Target>
        <ActionIcon
          data-testid={'bucket-row-menu-open-button'}
          title={'options'}
          variant="subtle"
          color="var(--mantine-color-text)"
        >
          <IconDotsVertical size={20} />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>{bucket.name}</Menu.Label>

        <Menu.Item
          leftSection={<IconShare size={16} />}
          onClick={onShareMenuClick}
          disabled={!bucket.isPublic}
        >
          Share bucket
        </Menu.Item>

        <Menu.Item
          leftSection={<IconInfoCircle size={16} />}
          onClick={() => openBucketInfoModal(bucket)}
          data-testid={'bucket-row-menu-info-button'}
        >
          Get info
        </Menu.Item>
        {/*
        <Menu.Item
          disabled
          leftSection={<IconPencil size={16} />}
          onClick={() => console.log('clicked: rename bucket')}
        >
          Rename bucket
        </Menu.Item> */}
        {/* <Menu.Divider /> */}
        <Activity mode={isReadOnly ? 'hidden' : 'visible'}>
          <Menu.Item
            color="red"
            leftSection={<IconTrash size={16} />}
            onClick={() => {
              if (bucket.fileCount > 0) {
                showNotification({
                  title: 'Delete Bucket',
                  message:
                    'Bucket is not empty. Please delete all files before deleting the bucket.',
                  color: NOTIFICATION_COLORS.ERROR,
                });
              }
              deleteBucket();
            }}
            disabled={isMaintenanceMode || isDeletingBucket}
            data-fetching={isDeletingBucket}
            data-testid={'bucket-row-menu-delete-button'}
          >
            Delete bucket
          </Menu.Item>
        </Activity>
      </Menu.Dropdown>
    </Menu>
  );
};
