import { Group, Table } from '@mantine/core';
import { IconFile } from '@tabler/icons-react';
import type { JSX } from 'react';
import { PendingTooltip } from '@/components/pages/bucket/PendingTooltip';
import { TruncatedText } from '@/components/TruncatedText';
import type { PendingFile } from '@/state/pendingFiles/pendingFiles.atoms';

type Props = {
  file: PendingFile;
};

export const PendingFileRow = ({ file }: Props): JSX.Element => {
  return (
    <Table.Tr
      opacity={0.6}
      key={file.name}
      style={{ cursor: 'pointer' }}
      role={'button'}
    >
      <Table.Td>
        <Group align="center" gap="xs" wrap="nowrap" style={{ minWidth: 0 }}>
          <IconFile />
          <TruncatedText
            text={file.name}
            textProps={{ fw: 700 }}
            tooltipProps={{ withArrow: true }}
          />
          <PendingTooltip type="file" />
        </Group>
      </Table.Td>
      <Table.Td />
      <Table.Td />
      <Table.Td />
      <Table.Td />
      <Table.Td />
    </Table.Tr>
  );
};
