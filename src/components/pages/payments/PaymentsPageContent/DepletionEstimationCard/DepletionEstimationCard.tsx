import { Box, Card, Group, Text } from '@mantine/core';
import { IconCircleFilled } from '@tabler/icons-react';
import { dayDiffFromToday } from '@/utils/date/date';

type DepletionEstimationCardProps = {
  estimatedDate: string | Date;
  subtitle?: string;
  iconColor?: string;
};

export const DepletionEstimationCard = ({
  estimatedDate,
  subtitle,
  iconColor = 'var(--mantine-color-other-dhLightGreen)',
}: DepletionEstimationCardProps) => {
  const dateObj =
    estimatedDate instanceof Date ? estimatedDate : new Date(estimatedDate);
  const days = dayDiffFromToday(dateObj);

  const displayDate = new Intl.DateTimeFormat(undefined, {
    month: '2-digit',
    day: '2-digit',
    year: 'numeric',
  }).format(dateObj);

  return (
    <Card p="xl" h="100%" role="region" aria-label="Depletion estimation">
      <Group fw={500} gap="xs">
        <IconCircleFilled color={iconColor} aria-hidden />
        <Text fw={500}>Depletion Estimation</Text>
      </Group>

      <Box mt="xl">
        <Text
          ff={'RB Kreol Text'}
          fw={500}
          size="64px"
          style={{ lineHeight: 1 }}
        >
          {displayDate}
        </Text>
      </Box>

      <Text mt="lg" c="dimmed">
        {subtitle ??
          `approx. ${days} days of storage remaining at current usage`}
      </Text>
    </Card>
  );
};
