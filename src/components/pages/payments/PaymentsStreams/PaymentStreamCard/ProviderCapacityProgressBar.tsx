import { Group, Progress, Stack, Text } from '@mantine/core';
import { Activity } from 'react';
import { formatFileSize } from '@/utils/fileSize/fileSize';
import { getPercentage } from '@/utils/number';

type Props = {
  capacityUsed: number;
  capacity: number;
  isLoading: boolean;
};
export const ProviderCapacityProgressBar = ({
  capacityUsed,
  capacity,
  isLoading,
}: Props) => {
  const capacityPercentage = getPercentage(capacityUsed ?? 0, capacity ?? 0);
  const capacityLabel = `${formatFileSize(capacityUsed)} / ${formatFileSize(capacity)}`;

  return (
    <Stack gap={4}>
      <Group justify="space-between">
        <Text size="xs" c="dimmed" tt="uppercase" fw={500}>
          Capacity
        </Text>
        <Activity mode={!isLoading ? 'visible' : 'hidden'}>
          <Text size="xs" fw={500}>
            {capacityLabel}
          </Text>
        </Activity>
      </Group>
      <Progress
        value={capacityPercentage}
        size={6}
        radius="xl"
        color={capacityPercentage > 90 ? 'red' : 'dhGreen'}
      />
    </Stack>
  );
};
