import { Box, Card, Divider, Grid, Group, Text } from '@mantine/core';
import { IconPackage } from '@tabler/icons-react';
import type { PendingBucket } from '@/state/pendingBuckets/pendingBuckets.atoms';
import { ICON_SIZE_TABLE } from '../../../bucket.constants';
import { PendingTooltip } from '../../../PendingTooltip';

export function PendingBucketCard({
  bucket,
}: {
  bucket: PendingBucket;
  isPending?: boolean;
}) {
  return (
    <Card withBorder>
      <Grid opacity={0.6}>
        <Grid.Col span={12}>
          <Group wrap="nowrap">
            <IconPackage size={ICON_SIZE_TABLE} />
            <Box>
              <Text lineClamp={1} fw={500}>
                {bucket.name}
              </Text>
              <PendingTooltip type="bucket" />
            </Box>
          </Group>
        </Grid.Col>

        <Divider py={2} w={'100%'} />
      </Grid>
    </Card>
  );
}
