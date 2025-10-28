import { Group, Table, Text } from '@mantine/core';
import { IconClock, IconFile } from '@tabler/icons-react';
import type { JSX } from 'react';
import type { PendingFile } from '@/state/pendingFiles/pendingFiles.atoms';

type Props = {
  file: PendingFile;
};

export const PendingFileTableRow = ({ file }: Props): JSX.Element => {
  return (
    <Table.Tr
      opacity={0.6}
      key={file.name}
      style={{ cursor: 'pointer' }}
      role={'button'}
    >
      <Table.Td>
        <IconClock size={14} />
      </Table.Td>
      <Table.Td>
        <Group>
          <IconFile />
          <Text fw={500}>{file.name}</Text>
        </Group>
      </Table.Td>
      <Table.Td />
      <Table.Td>
        <Text />
      </Table.Td>
      <Table.Td />
    </Table.Tr>
  );
};
