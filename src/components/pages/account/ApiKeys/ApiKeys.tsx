import { ActionButton } from '@/components/ActionButton';
import { Address } from '@/components/Address/Address';
import { formatDate } from '@/utils/date/date';
import { ActionIcon, Group, Stack, Text } from '@mantine/core';
import { IconTrash } from '@tabler/icons-react';
import type { JSX } from 'react';

const apiKeys = [
  {
    id: 1,
    key: '5ec770b4-01dd-4247-a238-836a4757badf',
    createdAt: 1749044282599,
  },
  {
    id: 2,
    key: '1ac8a2f5-341f-43d0-8cc3-671d6e5da6ca',
    createdAt: 1749044310730,
  },
];

export const ApiKeys = (): JSX.Element => {
  return (
    <Stack mt="md">
      <Text>Use your key for direct access to the Data Haven API.</Text>

      {apiKeys.map((key) => (
        <Stack key={key.key} gap={0} mb="md">
          <Group gap={1}>
            <Address address={key.key} copyable />
            <ActionIcon variant={'transparent'} title={'Remove'} color="red">
              <IconTrash size={20} stroke={1.5} />
            </ActionIcon>
          </Group>
          <Text size="xs">{formatDate(key.createdAt)}</Text>
        </Stack>
      ))}
      <ActionButton maw={200}>Generate key</ActionButton>
    </Stack>
  );
};
