import { Box, Grid, Stack, Text } from '@mantine/core';
import type { JSX } from 'react';
import { TokenAmount } from '@/components/TokenAmount';

interface Props {
  totalAmountPaid: string;
  costPerTick: string;
}

export function StreamStats({
  totalAmountPaid,
  costPerTick,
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
      </Grid>
    </Box>
  );
}
