'use client';

import { Card, Group, Stack, Text, ThemeIcon } from '@mantine/core';
import { IconClockHour3 } from '@tabler/icons-react';
import { type JSX, useMemo } from 'react';
import { InfoTooltipIcon } from '@/components/InfoTooltipIcon/InfoTooltipIcon';
import { PaymentsStreams } from '@/components/pages/payments/PaymentsStreams';
import { TokenAmount } from '@/components/TokenAmount';
import {
  usePaymentsStreams,
  useStorageRunway,
  useStorageStats,
} from '@/hooks/dataHaven/msp/useDhSdk';

import { formatDurationFromSeconds } from '@/utils/date/date';
import { formatFileSize } from '@/utils/fileSize/fileSize';

export const PaymentsPageContent = (): JSX.Element => {
  const { timeToDepletion, isLoading, isCritical } = useStorageRunway();
  const { data: storageStats, isLoading: isStatsLoading } = useStorageStats();
  const { data: paymentStreams, isLoading: isStreamsLoading } =
    usePaymentsStreams();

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

  const totalBucketsLabel = isStatsLoading
    ? 'Calculating…'
    : String(storageStats?.totalBuckets ?? 0);
  const totalFilesLabel = isStatsLoading
    ? 'Calculating…'
    : String(storageStats?.totalFiles ?? 0);
  const totalSizeLabel = isStatsLoading
    ? 'Calculating…'
    : formatFileSize(storageStats?.totalSizeBytes ?? 0);

  const { totalPaid, totalCostPerTick } = useMemo(() => {
    const streams = paymentStreams?.streams ?? [];

    return streams.reduce(
      (totals, stream) => {
        try {
          totals.totalPaid += BigInt(stream.totalAmountPaid ?? '0');
        } catch {
          totals.totalPaid += 0n;
        }

        try {
          totals.totalCostPerTick += BigInt(stream.costPerTick ?? '0');
        } catch {
          totals.totalCostPerTick += 0n;
        }

        return totals;
      },
      { totalPaid: 0n, totalCostPerTick: 0n },
    );
  }, [paymentStreams?.streams]);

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
              <Group align="center" gap={4}>
                <Text c="dimmed" size="sm">
                  Estimated Storage Runway
                </Text>
                <InfoTooltipIcon>
                  <Text size="xs">
                    If your balance reaches zero, all buckets and files will be
                    permanently deleted. Keep funds topped up to avoid losing
                    data.
                  </Text>
                </InfoTooltipIcon>
              </Group>
              <Text c={isCritical ? 'orange.6' : undefined} fw={600} size="lg">
                {summaryValue}
              </Text>
              <Text c="dimmed" size="xs">
                Updates automatically as balances and spending change.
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
      <Card withBorder>
        <Stack gap="sm">
          <Text c="dimmed" size="sm">
            Storage usage
          </Text>
          <Group gap="xl" wrap="wrap">
            <Stack gap={4}>
              <Text c="dimmed" size="xs">
                Total buckets
              </Text>
              <Text fw={600}>{totalBucketsLabel}</Text>
            </Stack>
            <Stack gap={4}>
              <Text c="dimmed" size="xs">
                Total files
              </Text>
              <Text fw={600}>{totalFilesLabel}</Text>
            </Stack>
            <Stack gap={4}>
              <Text c="dimmed" size="xs">
                Storage used
              </Text>
              <Text fw={600}>{totalSizeLabel}</Text>
            </Stack>
            <Stack gap={4}>
              <Text c="dimmed" size="xs">
                Total paid
              </Text>
              <TokenAmount amount={totalPaid} isLoading={isStreamsLoading} />
            </Stack>
            <Stack gap={4}>
              <Text c="dimmed" size="xs">
                Total cost / tick
              </Text>
              <TokenAmount
                amount={totalCostPerTick}
                isLoading={isStreamsLoading}
              />
            </Stack>
          </Group>
        </Stack>
      </Card>
      <PaymentsStreams />
    </Stack>
  );
};
