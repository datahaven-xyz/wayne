'use client';

import {
  Card,
  Grid,
  Group,
  Progress,
  Skeleton,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import type { JSX } from 'react';
import { useMemo } from 'react';
import type { DappMspStats } from '@/services/mspService/types';
import { formatFileSize } from '@/utils/fileSize/fileSize';

interface StatsHighlightsProps {
  stats?: DappMspStats;
  isLoading: boolean;
}

const NUMBER_FORMATTER = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
});

const formatCount = (value?: string | number) => {
  if (value === undefined) {
    return '—';
  }

  const numericValue = Number.parseFloat(String(value));

  if (!Number.isFinite(numericValue)) {
    return '—';
  }

  return NUMBER_FORMATTER.format(numericValue);
};

const parseBytes = (value?: string) => {
  if (!value) {
    return 0;
  }

  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

export function StatsHighlights({
  stats,
  isLoading,
}: StatsHighlightsProps): JSX.Element {
  const showSkeleton = isLoading && !stats;
  const totalBytes = parseBytes(stats?.capacity.totalBytes);
  const usedBytes = parseBytes(stats?.capacity.usedBytes);
  const availableBytes = parseBytes(stats?.capacity.availableBytes);
  const derivedAvailableBytes =
    availableBytes > 0 ? availableBytes : Math.max(totalBytes - usedBytes, 0);
  const usagePercent = totalBytes > 0 ? (usedBytes / totalBytes) * 100 : 0;
  const usageLabel = stats
    ? `${usagePercent.toFixed(1)}% used`
    : 'Awaiting data';

  const metrics = useMemo(() => {
    return [
      {
        label: 'Active users',
        value: stats ? formatCount(stats.activeUsers) : '—',
        hint: 'Accounts interacting with DataHaven',
      },
      {
        label: 'Buckets on network',
        value: stats ? formatCount(stats.bucketsAmount) : '—',
        hint: 'Registered storage buckets',
      },
      {
        label: 'Value propositions',
        value: stats ? formatCount(stats.valuePropsAmount) : '—',
        hint: 'Storage plans available',
      },
    ] as const;
  }, [stats]);

  return (
    <Stack gap="lg">
      <Stack gap="xs">
        <Title order={2} fw={700}>
          MSP stats
        </Title>
      </Stack>

      <Card withBorder radius="md" p="lg">
        {showSkeleton ? (
          <Stack gap="sm">
            <Skeleton height={18} width="35%" radius="xl" />
            <Skeleton height={28} width="45%" radius="xl" />
            <Skeleton height={12} width="60%" radius="xl" />
          </Stack>
        ) : (
          <Stack gap="sm">
            <Group justify="space-between" align="flex-end">
              <div>
                <Text size="sm" c="dimmed">
                  Capacity utilization
                </Text>
                <Title order={3} fw={700}>
                  {usageLabel}
                </Title>
              </div>
              {stats ? (
                <Text size="sm" c="dimmed">
                  {formatFileSize(derivedAvailableBytes)} free of{' '}
                  {formatFileSize(totalBytes)}
                </Text>
              ) : null}
            </Group>

            <Progress value={usagePercent} size="md" radius="xl" />

            <Text size="sm" c="dimmed">
              {stats
                ? `${formatFileSize(usedBytes)} used overall`
                : 'Connect to view usage'}
            </Text>
          </Stack>
        )}
      </Card>

      <Grid gutter="md">
        {metrics.map((metric) => (
          <Grid.Col key={metric.label} span={{ base: 12, sm: 6, md: 4 }}>
            <Card withBorder radius="md" p="md" h="100%">
              <Stack gap={4}>
                <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                  {metric.label}
                </Text>
                {showSkeleton ? (
                  <Skeleton height={22} width="60%" radius="xl" />
                ) : (
                  <Text size="lg" fw={700}>
                    {metric.value}
                  </Text>
                )}
                <Text size="xs" c="dimmed">
                  {metric.hint}
                </Text>
              </Stack>
            </Card>
          </Grid.Col>
        ))}
      </Grid>
    </Stack>
  );
}
