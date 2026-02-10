import { Box, Grid, Group, Progress, Stack, Text } from '@mantine/core';
import { Activity, type JSX } from 'react';
import { TokenAmount } from '@/components/TokenAmount';

interface Props {
  totalAmountPaid: string;
  costPerTick: string;
  capacityLabel: string;
  capacityPercentage: number;
  isLoading: boolean;
}

export function StreamStats({
  totalAmountPaid,
  costPerTick,
  capacityLabel,
  capacityPercentage,
  isLoading,
}: Props): JSX.Element {
  return (
    <Box px="md" pt={'xs'}>
      <Grid gutter="md">
        <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
          <Stack gap={2}>
            <Text size="xs" c="dimmed" tt="uppercase" fw={500}>
              Total Paid
            </Text>
            <TokenAmount amount={totalAmountPaid} fw={600} />
          </Stack>
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
          <Stack gap={2}>
            <Text size="xs" c="dimmed" tt="uppercase" fw={500}>
              Cost / Tick
            </Text>
            <TokenAmount amount={costPerTick} fw={600} />
          </Stack>
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 12, lg: 4 }}>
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
              <Activity mode={!isLoading ? 'visible' : 'hidden'}>
                <Progress
                  value={capacityPercentage}
                  size={6}
                  radius="xl"
                  color={capacityPercentage > 90 ? 'red' : 'dhGreen'}
                />
              </Activity>
            </Group>
          </Stack>
        </Grid.Col>
      </Grid>
    </Box>
  );
}
