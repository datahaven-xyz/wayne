import { Group, Table, Text } from '@mantine/core';
import type { FileEntry } from '@storagehub-sdk/msp-client';
import { IconFolder, IconFolderExclamation } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { openFileInfoModal } from '@/components/modals/FileInfoModal';
import { FileRowActionIcon } from '@/components/pages/bucket/FileRowActionIcon';
import { VirtualFolderInfoIcon } from '@/components/pages/bucket/VirtualFolderInfoIcon';
import { isVirtualFolder } from '@/hooks/dataHaven/useFileAndVirtualFolders';
import { ellipsis } from '@/utils/address';
import { getIconForMimeType } from '@/utils/fileIcons';

type Props = {
  file: FileEntry;
  index: number;
};

const getIcon = (file: FileEntry) => {
  if (file.type === 'folder') {
    return (
      <IconFolder
        size={25}
        stroke={1.5}
        color="var(--mantine-primary-color-9)"
      />
    );
  }

  if (isVirtualFolder(file)) {
    return (
      <IconFolderExclamation
        size={25}
        stroke={1.5}
        color="var(--mantine-color-dhBlue-6)"
      />
    );
  }

  const Icon = getIconForMimeType(file);
  return <Icon size={25} stroke={1.5} />;
};

export const BucketFileTableRow = ({ file, index }: Props): JSX.Element => {
  const icon = getIcon(file);
  const isFolder = file.type === 'folder';
  const router = useRouter();
  const pathName = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLTableRowElement>) => {
    const target = e.target as HTMLElement;
    if (isFolder || isVirtualFolder(file)) {
      router.push(`${pathName}/${file.name}`);
      return;
    }
    if (target.closest('[data-file-row-action-icon="true"]')) {
      return;
    }
    openFileInfoModal(file);
  };

  return (
    <Table.Tr
      key={file.name}
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      role={'button'}
    >
      <Table.Td>{index + 1}</Table.Td>
      <Table.Td>
        <Group>
          {icon}
          <Text fw={500}>{file.name}</Text>
          {isVirtualFolder(file) && <VirtualFolderInfoIcon />}
        </Group>
      </Table.Td>
      <Table.Td>{file.sizeBytes}</Table.Td>
      {/* <Table.Td>{new Date().getDate()}</Table.Td> */}
      <Table.Td>
        <Text>{ellipsis(file.fileKey, 7, 7)}</Text>
      </Table.Td>
      <Table.Td>
        {file.type !== 'folder' && <FileRowActionIcon file={file} />}
      </Table.Td>
    </Table.Tr>
  );
};
