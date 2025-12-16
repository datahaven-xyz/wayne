'use client';

import { ActionIcon, Menu, Tooltip } from '@mantine/core';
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
import {
  type DappFile,
  inProgressFileStatus,
} from '@/services/mspService/types';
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
  const isInProgress = file.status === inProgressFileStatus;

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

  const deleteTooltipLabel = isInProgress
    ? 'Cannot delete while upload is in progress.'
    : undefined;
  const isDeleteDisabled = isMaintenanceMode || isDeleting || isInProgress;

  const handleDeleteFile = () => {
    if (isInProgress) {
      return;
    }
    requestDeleteFile();
  };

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
        <Tooltip
          label={deleteTooltipLabel}
          disabled={!deleteTooltipLabel}
          position="left"
          withArrow
        >
          <Menu.Item
            color="red"
            leftSection={<IconTrash size={16} />}
            data-testid={'file-row-menu-delete-button'}
            onClick={handleDeleteFile}
            // onClick={() => deleteFile()}
            disabled={isDeleteDisabled}
          >
            Delete
          </Menu.Item>
        </Tooltip>
      </Menu.Dropdown>
    </Menu>
  );
};
