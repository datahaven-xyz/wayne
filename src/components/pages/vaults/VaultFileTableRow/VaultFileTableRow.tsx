import { openFileInfoModal } from '@/components/modals/FileInfoModal';
import { FileRowActionIcon } from '@/components/pages/vaults/FileRowActionIcon';
import type { VaultFile } from '@/components/pages/vaults/vaults.types';
import { formatDate } from '@/utils/date/date';
import { getIconForMimeType } from '@/utils/fileIcons';
import { Group, Table, Text } from '@mantine/core';

import type { JSX } from 'react';

type Props = {
  file: VaultFile;
  index: number;
};

export const VaultFileTableRow = ({ file, index }: Props): JSX.Element => {
  const Icon = getIconForMimeType(file.mimeType);

  const handleClick = (e: React.MouseEvent<HTMLTableRowElement>) => {
    const target = e.target as HTMLElement;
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
          <Icon size={25} stroke={1.5} />
          <Text fw={500}>{file.name}</Text>
        </Group>
      </Table.Td>
      <Table.Td>{file.size}</Table.Td>
      <Table.Td>{formatDate(file.uploadedAt)}</Table.Td>
      <Table.Td>
        <Text>{file.cid}</Text>
      </Table.Td>
      <Table.Td>
        <FileRowActionIcon />
      </Table.Td>
    </Table.Tr>
  );
};
