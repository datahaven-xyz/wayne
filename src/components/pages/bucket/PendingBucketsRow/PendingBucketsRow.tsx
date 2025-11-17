'use client';

import { Group, Table } from '@mantine/core';
import { IconClock, IconPackage } from '@tabler/icons-react';
import type { JSX } from 'react';
import { PendingTooltip } from '@/components/pages/bucket/PendingTooltip';
import type { PendingBucket } from '@/state/pendingBuckets/pendingBuckets.atoms';

type Props = {
  bucket: PendingBucket;
};

export const PendingBucketsRow = ({ bucket }: Props): JSX.Element => {
  return (
    <Table.Tr opacity={0.6} aria-disabled={true} key={bucket.name}>
      <Table.Td>
        <Group>
          <IconClock size={14} />
        </Group>
      </Table.Td>
      <Table.Td>
        <Group align="center">
          <IconPackage />
          {bucket.name}
          <PendingTooltip type="bucket" />
        </Group>
      </Table.Td>
      <Table.Td />
      <Table.Td />
    </Table.Tr>
  );
};
