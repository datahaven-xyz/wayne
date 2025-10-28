import { Group, Table, Text } from '@mantine/core';
import { IconClock, IconFile } from '@tabler/icons-react';
import type { JSX } from 'react';
import { InfoTooltipIcon } from '@/components/InfoTooltipIcon/InfoTooltipIcon';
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
        <Group>
          <IconClock size={14} />
        </Group>
      </Table.Td>
      <Table.Td>
        <Group align="center">
          <IconFile />
          <Text fw={500}>{file.name}</Text>
          <InfoTooltipIcon tooltipLabel="This file is being created on the blockchain and will appear once the transaction is confirmed" />
        </Group>
      </Table.Td>
      <Table.Td />
      <Table.Td></Table.Td>
      <Table.Td></Table.Td>
    </Table.Tr>
  );
};
