import { Card, Group, Stack, Text } from '@mantine/core';
import { IconClock, IconPackage } from '@tabler/icons-react';
import type { JSX } from 'react';
import { PendingTooltip } from '@/components/pages/bucket/PendingTooltip';
import { TruncatedText } from '@/components/TruncatedText';
import type { PendingBucket } from '@/state/pendingBuckets/pendingBuckets.atoms';

type Props = {
  bucket: PendingBucket;
};

export const PendingBucketCard = ({ bucket }: Props): JSX.Element => {
  return (
    <Card withBorder radius="lg" p="md" opacity={0.85} w="100%">
      <Group gap="sm" wrap="nowrap" align="flex-start">
        <IconClock size={16} stroke={1.5} />
        <IconPackage size={20} stroke={1.5} />
        <Stack gap={2} miw={0}>
          <TruncatedText
            text={bucket.name}
            textProps={{ fw: 600 }}
            tooltipProps={{ withArrow: true }}
          />
          <Group gap={4} align="center" wrap="wrap">
            <Text size="sm" c="dimmed">
              Bucket creation pending
            </Text>
            <PendingTooltip type="bucket" />
          </Group>
        </Stack>
      </Group>
    </Card>
  );
};
