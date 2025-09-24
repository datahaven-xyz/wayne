import { ActionIcon, Group, Table, Text } from '@mantine/core';
import {
  IconInfoSquareRounded,
  IconRestore,
  IconTrash,
} from '@tabler/icons-react';
import type { JSX } from 'react';
import type { BucketFile } from '@/components/pages/bucket/bucket.types';
import { useDappNotifications } from '@/hooks/notifications/useNotifications';
import { formatDate } from '@/utils/date/date';
import { getIconForMimeType } from '@/utils/fileIcons';

type Props = {
  file: BucketFile;
  index: number;
};

export const TrashFileTableRow = ({ file, index }: Props): JSX.Element => {
  const Icon = getIconForMimeType(file.mimeType);
  const { showNotification } = useDappNotifications();

  const onClick = (): void => {
    showNotification({
      title: 'Not Implemented',
      message: 'Not Implemented',
      color: 'red',
    });
  };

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
      <Table.Td style={{ whiteSpace: 'nowrap', minWidth: 200 }}>
        <Group gap={0}>
          <ActionIcon variant="transparent" size="md" onClick={onClick}>
            <IconInfoSquareRounded size={20} />
          </ActionIcon>
          <ActionIcon variant="transparent" size="md" onClick={onClick}>
            <IconRestore size={20} />
          </ActionIcon>
          <ActionIcon variant="transparent" size="md" onClick={onClick}>
            <IconTrash size={20} />
          </ActionIcon>
        </Group>
      </Table.Td>
    </Table.Tr>
  );
};
