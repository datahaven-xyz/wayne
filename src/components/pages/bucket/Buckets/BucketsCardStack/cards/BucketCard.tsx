import { Box, Card, Divider, Grid, Group, Text } from '@mantine/core';
import {
  IconFileStack,
  IconHash,
  IconPackage,
  IconShield,
  IconShieldOff,
} from '@tabler/icons-react';
import Link from 'next/link';
import { Activity } from 'react';
import { useChainConfig } from '@/hooks/useChainConfig';
import type { DappBucket } from '@/services/mspService/types';
import { BucketRowActionIcon } from '../../../BucketRowActionIcon';
import { ICON_SIZE_TABLE } from '../../../bucket.constants';

export function BucketCard({
  bucket,
  index = 0,
  isReadOnly = false,
}: {
  bucket: DappBucket;
  index?: number;
  isPending?: boolean;
  isReadOnly?: boolean;
}) {
  const { key } = useChainConfig();
  const path = `/${key}/buckets/${bucket.bucketId}`;

  return (
    <Card withBorder>
      <Grid>
        <Grid.Col span={10}>
          <Link href={path}>
            <Group wrap="nowrap">
              <IconPackage size={ICON_SIZE_TABLE} />
              <Box>
                <Text lineClamp={1} fw={500}>
                  {bucket.name}
                </Text>
              </Box>
            </Group>
          </Link>
        </Grid.Col>
        <Grid.Col span={2}>
          <Group justify="end">
            <BucketRowActionIcon bucket={bucket} isReadOnly={isReadOnly} />
          </Group>
        </Grid.Col>

        <Divider py={2} w={'100%'} />
        <Grid.Col span={12}>
          <Link href={path}>
            <Group>
              <Group gap={4}>
                <IconHash size={20} color="green" />
                <Text fw={600} fz={'xs'}>
                  {index + 1}
                </Text>
              </Group>
              <Group gap={4}>
                <IconFileStack size={20} color="green" />
                <Text fw={600} fz={'xs'}>
                  {bucket.fileCount} files
                </Text>
              </Group>
              <Group gap={4}>
                <Activity mode={bucket.isPublic ? 'visible' : 'hidden'}>
                  <IconShieldOff color="green" size={20} />
                  <Text fw={600} fz={'xs'}>
                    Public
                  </Text>
                </Activity>
                <Activity mode={!bucket.isPublic ? 'visible' : 'hidden'}>
                  <IconShield color="green" size={20} />
                  <Text fw={600} fz={'xs'}>
                    Private
                  </Text>
                </Activity>
              </Group>
            </Group>
          </Link>
        </Grid.Col>
      </Grid>
    </Card>
  );
}
