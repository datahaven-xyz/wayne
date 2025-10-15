'use client';
import { Card, ScrollArea, Table } from '@mantine/core';
import { type JSX, useMemo } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PageLoader } from '@/components/PageLoader';
import { BucketsRow } from '@/components/pages/bucket/BucketsRow';
import { useBucketList } from '@/hooks/dataHaven/msp/useDhSdk';
import commonClasses from '@/styles/common.module.css';

export const Buckets = (): JSX.Element => {
  const { data, isLoading } = useBucketList();

  const rows = useMemo(() => {
    if (!data?.length) return null;

    return data?.map?.((bucket, index) => (
      <BucketsRow key={bucket.bucketId} bucket={bucket} index={index} />
    ));
  }, [data]);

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
          {rows?.length && <Table.Tbody>{rows}</Table.Tbody>}
        </Table>
        {!rows?.length && <NoRecordsFound label="No buckets found" />}
      </ScrollArea>
    </Card>
  );
};
