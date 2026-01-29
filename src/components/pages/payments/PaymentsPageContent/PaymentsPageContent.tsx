'use client';

import { Card, Group, Skeleton, Stack, Text, ThemeIcon } from '@mantine/core';
import { IconClockHour3 } from '@tabler/icons-react';
import { Activity, type JSX, useMemo } from 'react';
import { InfoTooltipIcon } from '@/components/InfoTooltipIcon/InfoTooltipIcon';
import { getPaymentStreamTotals } from '@/components/pages/payments/PaymentsPageContent/paymentsPageContent.utils';
import { PaymentsStreams } from '@/components/pages/payments/PaymentsStreams';
import { TokenAmount } from '@/components/TokenAmount';
import { UserBalance } from '@/components/UserBalance/UserBalance';
import { DisplayFallback } from '@/config/config.constants';
import {
  usePaymentsStreams,
  useStorageRunway,
  useStorageStats,
} from '@/hooks/dataHaven/msp/useDhSdk';
import { useChainConfig } from '@/hooks/useChainConfig';
import { useFormatValue } from '@/hooks/useFormatValue';
import { formatDurationFromSeconds } from '@/utils/date/date';
import { formatFileSize } from '@/utils/fileSize/fileSize';

export const PaymentsPageContent = (): JSX.Element => {
  const { timeToDepletion, isLoading, isCritical } = useStorageRunway();
  const { data: storageStats, isLoading: isStatsLoading } = useStorageStats();
  const { data: paymentStreams, isLoading: isStreamsLoading } =
    usePaymentsStreams();
  const chainConfig = useChainConfig();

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

  const { totalPaid, totalCostPerTick } = useMemo(() => {
    return getPaymentStreamTotals(paymentStreams?.streams ?? []);
  }, [paymentStreams?.streams]);

  const totalPaidAssetAmount = chainConfig.getAssetAmount(totalPaid);
  const totalCostAssetAmount = chainConfig.getAssetAmount(totalCostPerTick);
  const totalPaidFull = useFormatValue({
    value: totalPaidAssetAmount?.toDecimal(18),
    maxDecimals: 18,
    raw: true,
  });
  const totalCostFull = useFormatValue({
    value: totalCostAssetAmount?.toDecimal(18),
    maxDecimals: 18,
    raw: true,
  });
  const totalPaidTooltip = isStreamsLoading
    ? 'Calculating…'
    : totalPaidFull
      ? `${totalPaidFull} ${totalPaidAssetAmount?.getSymbol() ?? ''}`.trim()
      : DisplayFallback.Dash;
  const totalCostTooltip = isStreamsLoading
    ? 'Calculating…'
    : totalCostFull
      ? `${totalCostFull} ${totalCostAssetAmount?.getSymbol() ?? ''}`.trim()
      : DisplayFallback.Dash;

  return (
    <Stack gap="lg">
      <Card withBorder>
        <Stack gap="md">
          <Group align="flex-start" justify="space-between" wrap="wrap">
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
                      If your balance reaches zero, all buckets and files will
                      be permanently deleted. Keep funds topped up to avoid
                      losing data.
                    </Text>
                  </InfoTooltipIcon>
                </Group>
                <Text
                  c={isCritical ? 'orange.6' : undefined}
                  fw={600}
                  size="lg"
                >
                  {summaryValue}
                </Text>
                <Text c="dimmed" size="xs">
                  Updates automatically as balances and spending change.
                </Text>
              </Stack>
            </Group>
            <Stack align="flex-end" gap="xs">
              {isCritical && !isLoading ? (
                <Text c="orange.6" fw={500} size="sm">
                  Below 7-day runway
                </Text>
              ) : null}
              <UserBalance />
            </Stack>
          </Group>

          <Stack gap="sm">
            <Text size="sm">Storage usage</Text>
            <Group align="stretch" gap="md" grow wrap="wrap">
              <Card withBorder p="md" radius="md">
                <Group gap="xl" wrap="wrap">
                  <Stack gap={4}>
                    <Text c="dimmed" size="xs">
                      Total buckets
                    </Text>
                    <Activity mode={isStatsLoading ? 'visible' : 'hidden'}>
                      <Skeleton h={16} w={48} />
                    </Activity>
                    <Activity mode={!isStatsLoading ? 'visible' : 'hidden'}>
                      <Text fw={600}>{storageStats?.totalBuckets ?? 0}</Text>
                    </Activity>
                  </Stack>
                  <Stack gap={4}>
                    <Text c="dimmed" size="xs">
                      Total files
                    </Text>
                    <Activity mode={isStatsLoading ? 'visible' : 'hidden'}>
                      <Skeleton h={16} w={48} />
                    </Activity>
                    <Activity mode={!isStatsLoading ? 'visible' : 'hidden'}>
                      <Text fw={600}>{storageStats?.totalFiles ?? 0}</Text>
                    </Activity>
                  </Stack>
                  <Stack gap={4}>
                    <Text c="dimmed" size="xs">
                      Storage used
                    </Text>
                    <Activity mode={isStatsLoading ? 'visible' : 'hidden'}>
                      <Skeleton h={16} w={80} />
                    </Activity>
                    <Activity mode={!isStatsLoading ? 'visible' : 'hidden'}>
                      <Text fw={600}>
                        {formatFileSize(storageStats?.totalSizeBytes ?? 0)}
                      </Text>
                    </Activity>
                  </Stack>
                </Group>
              </Card>
              <Card withBorder p="md" radius="md">
                <Group gap="xl" wrap="wrap">
                  <Stack gap={4}>
                    <Group align="center" gap={4}>
                      <Text c="dimmed" size="xs">
                        Total paid
                      </Text>
                      <InfoTooltipIcon>
                        <Text size="xs">{totalPaidTooltip}</Text>
                      </InfoTooltipIcon>
                    </Group>
                    <TokenAmount
                      amount={totalPaid}
                      isLoading={isStreamsLoading}
                      maxDecimals={8}
                    />
                  </Stack>
                  <Stack gap={4}>
                    <Group align="center" gap={4}>
                      <Text c="dimmed" size="xs">
                        Total cost / tick
                      </Text>
                      <InfoTooltipIcon>
                        <Text size="xs">{totalCostTooltip}</Text>
                      </InfoTooltipIcon>
                    </Group>
                    <TokenAmount
                      amount={totalCostPerTick}
                      isLoading={isStreamsLoading}
                      maxDecimals={8}
                    />
                  </Stack>
                </Group>
              </Card>
            </Group>
          </Stack>
        </Stack>
      </Card>
      <PaymentsStreams />
    </Stack>
  );
};
