'use client';

import { ActionIcon, Menu, Tooltip } from '@mantine/core';
import {
  IconDotsVertical,
  IconDownload,
  IconEye,
  IconPencil,
  IconTrash,
} from '@tabler/icons-react';
import mime from 'mime-types';
import { Activity, type JSX, useState } from 'react';
import { openFilePreviewModal } from '@/components/modals/FilePreviewModal/FilePreviewModal';
import { RowLoader } from '@/components/RowLoader';

import { useDownloadByKey } from '@/hooks/dataHaven/msp/downloadFIle/useDownloadByKey';
import { useDeleteFile } from '@/hooks/dataHaven/storageHub/useDeleteFile';
import {
  type DappFile,
  inProgressFileStatus,
} from '@/services/mspService/types';
import { useMaintenanceMode } from '@/state/maintenance/maintenance.hooks';
import type { HexString } from '@/types/hex';
import { isPreviewMimeType } from '@/utils/mimeType/mimeType';

export const FileRowActionIcon = ({
  file,
  bucketId,
  isReadOnly = false,
}: {
  file: DappFile;
  bucketId: HexString;
  isReadOnly?: boolean;
}): JSX.Element => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { downloadByKey, isLoading: isDownloading } = useDownloadByKey(file);
  const isMaintenanceMode = useMaintenanceMode();
  const isInProgress = file.status === inProgressFileStatus;

  const { deleteFile, isLoading: isDeleting } = useDeleteFile({
    bucketId,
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
    onError: () => {
      setLoading(false);
    },
  });

  const fileMimeType = mime.lookup(file.name);
  const canPreview = fileMimeType && isPreviewMimeType(fileMimeType);

  const deleteTooltipLabel = isInProgress
    ? 'Cannot delete while upload is in progress.'
    : undefined;
  const isDeleteDisabled = isMaintenanceMode || isDeleting || isInProgress;

  const handleDeleteFile = () => {
    if (isInProgress) {
      return;
    }
    deleteFile();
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
        <Activity mode={canPreview ? 'visible' : 'hidden'}>
          <Menu.Item
            leftSection={<IconEye size={16} />}
            onClick={(e) => {
              e.stopPropagation();
              openFilePreviewModal(bucketId, file);
            }}
          >
            Preview
          </Menu.Item>
        </Activity>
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
        <Activity mode={isReadOnly ? 'hidden' : 'visible'}>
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
              disabled={isDeleteDisabled}
            >
              Delete
            </Menu.Item>
          </Tooltip>
        </Activity>
      </Menu.Dropdown>
    </Menu>
  );
};
