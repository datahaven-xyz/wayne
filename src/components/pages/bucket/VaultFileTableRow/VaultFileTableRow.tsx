import { Group, Table, Text } from '@mantine/core';
import type { FileEntry } from '@storagehub-sdk/msp-client';
import { IconFolder } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { openFileInfoModal } from '@/components/modals/FileInfoModal';
import { FileRowActionIcon } from '@/components/pages/bucket/FileRowActionIcon';
import { ellipsis } from '@/utils/address';
import { getIconForMimeType } from '@/utils/fileIcons';

type Props = {
  file: FileEntry;
  index: number;
};

const getIcon = (type: string) => {
  if (type === 'folder') {
    return IconFolder;
  }

  return getIconForMimeType(type);
};

export const VaultFileTableRow = ({ file, index }: Props): JSX.Element => {
  const Icon = getIcon(file.type);
  const isFolder = file.type === 'folder';
  const router = useRouter();
  const pathName = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLTableRowElement>) => {
    const target = e.target as HTMLElement;
    if (isFolder) {
      router.push(`${pathName}/${file.name}`);
      return;
    }
    if (target.closest('[data-file-row-action-icon="true"]')) {
      return;
    }
    openFileInfoModal(file);
  };

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ VaultFileTableRow.tsx:41 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* file = ');
  console.log(file);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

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
          <Icon size={25} stroke={1.5} />
          <Text fw={500}>{file.name}</Text>
        </Group>
      </Table.Td>
      <Table.Td>{file.sizeBytes}</Table.Td>
      {/* <Table.Td>{new Date().getDate()}</Table.Td> */}
      <Table.Td>
        <Text>{ellipsis(file.fileKey, 7, 7)}</Text>
      </Table.Td>
      <Table.Td>
        <FileRowActionIcon />
      </Table.Td>
    </Table.Tr>
  );
};
