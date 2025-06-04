import type { VaultFile } from '@/components/pages/vaults/vaults.types';
import { formatDate } from '@/utils/date/date';
import { getIconForMimeType } from '@/utils/fileIcons';
import { ActionIcon, Group, Table, Text } from '@mantine/core';
import {
  IconInfoSquareRounded,
  IconRestore,
  IconTrash,
} from '@tabler/icons-react';

import type { JSX } from 'react';

type Props = {
  file: VaultFile;
  index: number;
};

export const TrashFileTableRow = ({ file, index }: Props): JSX.Element => {
  const Icon = getIconForMimeType(file.mimeType);

  return (
    <Table.Tr key={file.name}>
      <Table.Td>{index + 1}</Table.Td>
      <Table.Td>
        <Group>
          <Icon size={25} stroke={1.5} />
          <Text fw={500}>{file.name}</Text>
        </Group>
      </Table.Td>
      <Table.Td>{formatDate(file.lastModified)}</Table.Td>
      <Table.Td>
        <Group>
          <ActionIcon variant="transparent">
            <IconInfoSquareRounded />
          </ActionIcon>
          <ActionIcon variant="transparent">
            <IconRestore />
          </ActionIcon>
          <ActionIcon variant="transparent">
            <IconTrash />
          </ActionIcon>
        </Group>
      </Table.Td>
    </Table.Tr>
  );
};
