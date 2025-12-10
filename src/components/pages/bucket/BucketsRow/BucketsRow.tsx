'use client';

import { Badge, Group, Table, Text } from '@mantine/core';
import { IconPackage } from '@tabler/icons-react';
import Link from 'next/link';
import type { JSX } from 'react';
import { BucketRowActionIcon } from '@/components/pages/bucket/BucketRowActionIcon';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import { TruncatedText } from '@/components/TruncatedText';
import { useChainConfig } from '@/hooks/useChainConfig';
import type { DappBucket } from '@/services/mspService/types';
import classes from './BucketsRow.module.css';

type Props = {
  bucket: DappBucket;
  index: number;
};

export const BucketsRow = ({ bucket, index }: Props): JSX.Element => {
  const { key } = useChainConfig();
  const path = `/${key}/buckets/${bucket.bucketId}`;

  const kindLabel = bucket.isPublic ? 'Public' : 'Private';
  const kindColor = bucket.isPublic ? 'green' : 'grape';

  return (
    <Table.Tr
      role="row"
      key={bucket.name}
      data-testid="bucket-row-ready"
      data-bucket-name={bucket.name}
    >
      <Table.Td>
        <Link
          href={path}
          className={`${classes.cellLink} ${classes.indexLink}`}
        >
          {index + 1}
        </Link>
      </Table.Td>
      <Table.Td>
        <Link href={path} className={classes.cellLink}>
          <Group
            gap="xs"
            wrap="nowrap"
            align="center"
            className={classes.nameContent}
          >
            <IconPackage size={ICON_SIZE_TABLE} />
            <TruncatedText
              text={bucket.name}
              textProps={{ fw: 600 }}
              tooltipProps={{ withArrow: true }}
            />
          </Group>
        </Link>
      </Table.Td>
      <Table.Td>
        <Link href={path} className={`${classes.cellLink} ${classes.metaLink}`}>
          <Badge color={kindColor} variant="light" size="sm">
            {kindLabel}
          </Badge>
        </Link>
      </Table.Td>
      <Table.Td>
        <Link href={path} className={`${classes.cellLink} ${classes.metaLink}`}>
          <Text fw={600}>{bucket.fileCount}</Text>
        </Link>
      </Table.Td>
      <Table.Td>
        <BucketRowActionIcon bucket={bucket} />
      </Table.Td>
    </Table.Tr>
  );
};
