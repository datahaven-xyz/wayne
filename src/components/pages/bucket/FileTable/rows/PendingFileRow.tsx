import { Group, Table, Text } from '@mantine/core';
import { IconFile } from '@tabler/icons-react';
import type { JSX } from 'react';
import { PendingTooltip } from '@/components/pages/bucket/PendingTooltip';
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
        <Group align="center" wrap="nowrap">
          <IconFile />
          <Text
            lineClamp={1}
            style={{
              wordBreak: 'break-all',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
            fw={700}
          >
            {file.name}
          </Text>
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
