'use client';

import { Group, Table, Text } from '@mantine/core';
import { IconPackage } from '@tabler/icons-react';
import Link from 'next/link';
import type { JSX } from 'react';
import { BucketRowActionIcon } from '@/components/pages/bucket/BucketRowActionIcon';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import { useChainConfig } from '@/hooks/useChainConfig';
import type { DappBucket } from '@/services/mspService/types';

type Props = {
  bucket: DappBucket;
  index: number;
  isReadOnly?: boolean;
};

export const BucketsRow = ({
  bucket,
  index,
  isReadOnly = false,
}: Props): JSX.Element => {
  const { key } = useChainConfig();
  const path = `/${key}/buckets/${bucket.bucketId}`;

  return (
    <Table.Tr
      role="row"
      key={bucket.name}
      data-testid="bucket-row-ready"
      data-bucket-name={bucket.name}
    >
      <Table.Td>
        <Link href={path} className="block p-2">
          {index + 1}
        </Link>
      </Table.Td>
      <Table.Td>
        <Link href={path} className="flex gap-2 items-center p-2">
          <Group wrap="nowrap" maw={320}>
            <IconPackage size={ICON_SIZE_TABLE} />
            <Text truncate="end">{bucket.name}</Text>
          </Group>
        </Link>
      </Table.Td>
      <Table.Td>
        <Link href={path} className="block p-2">
          {bucket.isPublic ? 'Public' : 'Private'}
        </Link>
      </Table.Td>
      <Table.Td>
        <Link href={path} className="block p-2">
          {bucket.fileCount}
        </Link>
      </Table.Td>
      <Table.Td>
        <BucketRowActionIcon bucket={bucket} isReadOnly={isReadOnly} />
      </Table.Td>
    </Table.Tr>
  );
};
