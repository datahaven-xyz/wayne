import { ActionIcon, Menu } from '@mantine/core';
import { useDebouncedCallback } from '@mantine/hooks';
import {
  IconDotsVertical,
  IconDownload,
  IconPencil,
  IconTrash,
} from '@tabler/icons-react';
import { type JSX, useState } from 'react';
import { RowLoader } from '@/components/RowLoader';
import { useDownloadByKey } from '@/hooks/dataHaven/msp/downloadFIle/useDownloadByKey';
import { useFileListInvalidate } from '@/hooks/dataHaven/msp/useFileList';
import { useDeleteFile } from '@/hooks/dataHaven/storageHub/useDeleteFile';
import type { DappFile } from '@/services/mspService/types';

export const FileRowActionIcon = ({
  file,
  bucketId,
}: {
  file: DappFile;
  bucketId: string;
}): JSX.Element => {
  const [open, setOpen] = useState(false);
  const { downloadByKey, isLoading: isDownloading } = useDownloadByKey(file);
  const invalidateFileList = useFileListInvalidate();
  const debouncedInvalidateFileList = useDebouncedCallback(
    () => invalidateFileList(),
    15_000,
  );

  const { deleteFile, isLoading: isDeleting } = useDeleteFile({
    bucketId,
    file,
    enabled: open,
    onSuccess: () => {
      setOpen(false);
      debouncedInvalidateFileList();
    },
  });

  if (isDeleting) {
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
        <Menu.Item
          color="red"
          leftSection={<IconTrash size={16} />}
          onClick={() => deleteFile()}
          disabled={isDeleting}
        >
          Delete
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};
