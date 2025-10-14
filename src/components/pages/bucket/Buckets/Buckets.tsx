'use client';
import { Card, ScrollArea, Table } from '@mantine/core';
import type { JSX } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PageLoader } from '@/components/PageLoader';
import { BucketsRow } from '@/components/pages/bucket/BucketsRow';
import { useBucketList } from '@/hooks/dataHaven/msp/useDhSdk';
import commonClasses from '@/styles/common.module.css';

export const Buckets = (): JSX.Element => {
  const { data, isLoading } = useBucketList();

  const rows = data?.map?.((bucket, index) => (
    <BucketsRow key={bucket.bucketId} bucket={bucket} index={index} />
  ));

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <Card mt={'md'}>
      <ScrollArea>
        <Table className={commonClasses.tableTbodyHover}>
          <Table.Thead>
            <Table.Tr>
              <Table.Th w={30}>{'#'}</Table.Th>
              <Table.Th>Name</Table.Th>
              <Table.Th>Modified on</Table.Th>
              <Table.Th w={30}>{''}</Table.Th>
            </Table.Tr>
          </Table.Thead>
          {rows?.length && rows?.length > 0 && (
            <Table.Tbody>{rows}</Table.Tbody>
          )}
          {rows?.length === 0 && <NoRecordsFound label="No buckets found" />}
        </Table>
      </ScrollArea>
    </Card>
  );
};
