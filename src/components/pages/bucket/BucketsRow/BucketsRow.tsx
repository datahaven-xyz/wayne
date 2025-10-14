import { Group, Table } from '@mantine/core';
import { IconPackage } from '@tabler/icons-react';
import Link from 'next/link';
import type { JSX } from 'react';
import { BucketRowActionIcon } from '@/components/pages/bucket/BucketRowActionIcon';
import type { DappBucket } from '@/services/mspService/types';

import { useSelectedChainKey } from '@/state/chain/chain.hooks';

type Props = {
  bucket: DappBucket;
  index: number;
};

export const BucketsRow = ({ bucket, index }: Props): JSX.Element => {
  const chainKey = useSelectedChainKey();
  const path = `/${chainKey}/buckets/${bucket.bucketId}`;

  return (
    <Table.Tr key={bucket.name}>
      <Table.Td>
        <Link href={path} className="block p-2">
          {index + 1}
        </Link>
      </Table.Td>
      <Table.Td>
        <Link href={path} className="flex gap-2 items-center p-2">
          <Group>
            <IconPackage />
            {bucket.name}
          </Group>
        </Link>
      </Table.Td>
      <Table.Td>
        <Link href={path} className="block p-2">
          {/* <Box>{formatDate(bucket.modifiedAt)}</Box> */}
          TODO: Add modified date
        </Link>
      </Table.Td>
      <Table.Td>
        <BucketRowActionIcon bucket={bucket} />
      </Table.Td>
    </Table.Tr>
  );
};
