'use client';

import { ActionIcon, Menu, rem } from '@mantine/core';
import {
  IconDotsVertical,
  IconDownload,
  IconPencil,
  IconTrash,
} from '@tabler/icons-react';
import { type JSX, useState } from 'react';
import { RowLoader } from '@/components/RowLoader';
import { useRequestDeleteFileContract } from '@/hooks/dataHaven/contracts/useRequestDeleteFileContract';
import { useDownloadByKey } from '@/hooks/dataHaven/msp/downloadFIle/useDownloadByKey';
import type { DappFile } from '@/services/mspService/types';
import { useMaintenanceMode } from '@/state/maintenance/maintenance.hooks';
import { format0xPrefixId } from '@/utils/bucketId';

export const FileRowActionIcon = ({
  file,
  bucketId,
}: {
  file: DappFile;
  bucketId: string;
}): JSX.Element => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { downloadByKey, isLoading: isDownloading } = useDownloadByKey(file);
  const isMaintenanceMode = useMaintenanceMode();

  // const { deleteFile, isLoading: isDeleting } = useDeleteFile({
  //   bucketId,
  //   file,
  //   enabled: open,
  //   onSuccess: () => {
  //     setOpen(false);
  //   },
  //   onCalled: () => {
  //     if (!loading) {
  //       setLoading(true);
  //     }
  //   },
  // });

  const { requestDeleteFile, isLoading: isDeleting } =
    useRequestDeleteFileContract({
      bucketId: format0xPrefixId(bucketId),
      file,
      enabled: open,
      onSuccess: () => {
        setOpen(false);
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

  return (
    <Menu shadow={'md'} position={'left-start'}>
      <Menu.Target>
        <ActionIcon
          title={'options'}
          variant="subtle"
          color="var(--mantine-color-text)"
          data-file-row-action-icon="true"
          data-testid={'file-row-menu-open-button'}
          onClick={(e) => {
            e.stopPropagation();
            setOpen((prev) => !prev);
          }}
          disabled={isDeleting}
          data-fetching={isDeleting}
          size="lg"
          radius="xl"
          style={{ minWidth: rem(48), minHeight: rem(48) }}
        >
          <IconDotsVertical size={20} />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown
        data-file-row-action-icon="true"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <Menu.Item
          leftSection={<IconDownload size={16} />}
          onClick={(e) => {
            e.stopPropagation();
            downloadByKey();
          }}
          disabled={isDownloading}
          data-fetching={isDownloading}
        >
          Download
        </Menu.Item>
        <Menu.Item
          disabled
          leftSection={<IconPencil size={16} />}
          onClick={() => console.log('clicked: rename bucket')}
        >
          Rename
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item
          color="red"
          leftSection={<IconTrash size={16} />}
          data-testid={'file-row-menu-delete-button'}
          // onClick={() => deleteFile()}
          onClick={() => requestDeleteFile()}
          disabled={isMaintenanceMode || isDeleting}
        >
          Delete
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};
