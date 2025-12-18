'use client';

import { Card, Group, Stack, Text, ThemeIcon } from '@mantine/core';
import { IconClockHour3 } from '@tabler/icons-react';
import type { JSX } from 'react';
import { PaymentsStreams } from '@/components/pages/payments/PaymentsStreams';
import { useTimeToDepletion } from '@/hooks/dataHaven/msp/useDhSdk';
import { formatDurationFromSeconds } from '@/utils/date/date';

export const PaymentsPageContent = (): JSX.Element => {
  const { timeToDepletion, isLoading, isCritical } = useTimeToDepletion();

  const formattedRunway =
    timeToDepletion > 0
      ? formatDurationFromSeconds(timeToDepletion, {
          precision: 2,
          style: 'long',
        })
      : undefined;

  const summaryValue = isLoading
    ? 'Calculating…'
    : (formattedRunway ?? 'Add funds to continue streaming');

  return (
    <Stack gap="lg">
      <Card withBorder>
        <Group align="flex-start" justify="space-between">
          <Group gap="sm">
            <ThemeIcon
              color={isCritical ? 'orange' : 'green'}
              radius="xl"
              size="lg"
              variant="light"
            >
              <IconClockHour3 size={20} />
            </ThemeIcon>
            <Stack gap={4}>
              <Text c="dimmed" size="sm">
                Estimated Storage Runway
              </Text>
              <Text c={isCritical ? 'orange.6' : undefined} fw={600} size="lg">
                {summaryValue}
              </Text>
            </Stack>
          </Group>
          {isCritical && !isLoading ? (
            <Text c="orange.6" fw={500} size="sm">
              Below 7-day runway
            </Text>
          ) : null}
        </Group>
      </Card>
      <PaymentsStreams />
    </Stack>
  );
};
