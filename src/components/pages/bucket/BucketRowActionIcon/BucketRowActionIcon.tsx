'use client';

import { ActionIcon, Menu } from '@mantine/core';
import { useClipboard, useDebouncedCallback } from '@mantine/hooks';
import { IconDotsVertical, IconShare, IconTrash } from '@tabler/icons-react';
import { type JSX, useState } from 'react';
import { RowLoader } from '@/components/RowLoader';
import { useDeleteBucketContract } from '@/hooks/dataHaven/contracts/useDeleteBucketContract';
import { useBucketList } from '@/hooks/dataHaven/msp/useDhSdk';
import {
  NOTIFICATION_COLORS,
  useDappNotifications,
} from '@/hooks/notifications/useNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';
import type { DappBucket } from '@/services/mspService/types';
import { useMaintenanceMode } from '@/state/maintenance/maintenance.hooks';

type Props = {
  bucket: DappBucket;
};

export const BucketRowActionIcon = ({ bucket }: Props): JSX.Element => {
  const [loading, setLoading] = useState(false);
  const { key } = useChainConfig();
  const { showNotification } = useDappNotifications();
  const { refetch } = useBucketList();
  const isMaintenanceMode = useMaintenanceMode();
  const { copy } = useClipboard({ timeout: 500 });
  const [open, setOpen] = useState(false);

  const refetchAfterTimeout = useDebouncedCallback(() => refetch(), 15_000);

  // const { deleteBucket, isLoading: isDeletingBucket } = useDeleteBucket({
  //   bucketId: bucket.bucketId,
  //   onSuccess: () => {
  //     refetch();
  //     refetchAfterTimeout();
  //   },
  //   onCalled: () => {
  //     if (!loading) {
  //       setLoading(true);
  //     }
  //   },
  // });

  const { deleteBucket, isLoading: isDeletingBucket } = useDeleteBucketContract(
    {
      bucketId: bucket.bucketId,
      onSuccess: () => {
        refetchAfterTimeout();
        setOpen(false);
      },
      onSent: () => {
        if (!loading) {
          setLoading(true);
        }
      },
      enabled: open,
    },
  );

  if (loading) {
    return <RowLoader />;
  }

  const onShareMenuClick = () => {
    const bucketUrl = new URL(
      `/${key}/buckets/${bucket.bucketId}`,
      window.location.origin,
    ).toString();

    copy(bucketUrl);
    showNotification({
      title: 'Link copied',
      message: 'Bucket URL copied to clipboard.',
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
          onClick={(e) => {
            e.stopPropagation();
            setOpen((val) => !val);
          }}
        >
          <IconDotsVertical size={20} />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>{bucket.name}</Menu.Label>
        <Menu.Item
          leftSection={<IconShare size={16} />}
          onClick={onShareMenuClick}
        >
          Share bucket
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
        <Menu.Item
          color="red"
          leftSection={<IconTrash size={16} />}
          onClick={() => deleteBucket()}
          disabled={isMaintenanceMode || isDeletingBucket}
          data-fetching={isDeletingBucket}
          data-testid={'bucket-row-menu-delete-button'}
        >
          Delete bucket
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};
