'use client';

import { AreaChart } from '@mantine/charts';
import { Button, Card, Group, Title } from '@mantine/core';
import { IconCircleFilled } from '@tabler/icons-react';

type UsagePoint = {
  date: string | Date;
  value: number;
};

type DailyUsageSectionProps = {
  title?: string;
  tokenSymbol?: string;
  data: UsagePoint[];
  height?: number;
  onAddClick?: () => void;
  accentColor?: string;
  panelBg?: string;
};

export function DailyUsageSection({
  title = 'Daily Usage',
  tokenSymbol = '$HAVE',
  data,
  height = 300,
  onAddClick,
  accentColor = 'var(--mantine-color-other-dhLightGreen)',
}: DailyUsageSectionProps) {
  const chartData = normalize(data);

  return (
    <Card
      p="xl"
      radius="xl"
      w={'100%'}
      role="region"
      aria-label={`${title} chart`}
    >
      <Group justify="space-between" align="center" mb="xl" wrap="nowrap">
        <Group gap="xs" wrap="nowrap">
          <IconCircleFilled color={accentColor} aria-hidden />
          <Title fw={600} style={{ fontFamily: 'RB Kreol Text, inherit' }}>
            {title}
          </Title>
        </Group>

        <Button
          radius="lg"
          px="md"
          styles={{
            root: {
              background: accentColor,
              color: 'var(--mantine-color-black)',
            },
          }}
          onClick={onAddClick}
        >
          + ADD {tokenSymbol}
        </Button>
      </Group>

      <AreaChart
        mt={'xl'}
        withGradient={false}
        h={height}
        data={chartData}
        dataKey="label"
        withTooltip
        curveType="linear"
        gridAxis="y"
        series={[{ name: 'value', color: accentColor }]}
        xAxisProps={{ tickLine: false, axisLine: false }}
        yAxisProps={{ tickLine: false, axisLine: false, width: 28 }}
        strokeWidth={2}
      />
    </Card>
  );
}

const formatLabel = (d: string | Date) => {
  const date = d instanceof Date ? d : new Date(d);
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: '2-digit',
  }).format(date);
};

const normalize = (points: UsagePoint[]) =>
  points.map((p) => ({
    label: formatLabel(p.date),
    value: p.value,
  }));
