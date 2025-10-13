import { ActionIcon, Menu } from '@mantine/core';
import {
  IconDotsVertical,
  IconDownload,
  IconPencil,
  IconTrash,
} from '@tabler/icons-react';
import type { JSX } from 'react';
import { useDownloadByKey } from '@/hooks/dataHaven/msp/downloadFIle/useDownloadByKey';
import type { DappFile } from '@/services/mspService/files.mapper';

export const FileRowActionIcon = ({
  file,
}: {
  file: DappFile;
}): JSX.Element => {
  const { downloadByKey, isLoading: isDownloading } = useDownloadByKey(file);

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
          }}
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
          leftSection={<IconPencil size={16} />}
          onClick={() => console.log('clicked: rename bucket')}
        >
          Rename
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item
          color="red"
          leftSection={<IconTrash size={16} />}
          onClick={() => console.log('clicked: delete bucket')}
        >
          Delete
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};
