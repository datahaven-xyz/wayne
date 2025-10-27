'use client';

import { Group, Table } from '@mantine/core';
import { IconClock, IconPackage } from '@tabler/icons-react';
import type { JSX } from 'react';
import type { PendingBucketsAtomType } from '@/state/pendingBuckets/pendingBuckets.atoms';

type Props = {
  bucket: PendingBucketsAtomType;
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
        <Group>
          <IconPackage />
          {bucket.name}
        </Group>
      </Table.Td>
      <Table.Td>
        {/* <Box>{formatDate(bucket.modifiedAt)}</Box> */}
        TODO: Add modified date
      </Table.Td>
      <Table.Td />
    </Table.Tr>
  );
};
