'use client';
import { Card, ScrollArea, Table } from '@mantine/core';
import { useDebouncedCallback } from '@mantine/hooks';
import { type JSX, useEffect, useMemo } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PageLoader } from '@/components/PageLoader';
import { BucketCreateInfo } from '@/components/pages/bucket/BucketCreateInfo';
import { BucketsRow } from '@/components/pages/bucket/BucketsRow';
import { useBucketList } from '@/hooks/dataHaven/msp/useDhSdk';
import { useBucketCreateAccepted } from '@/state/bucketCreateInfo/bucketCreateInfo.hooks';
import {
  usePendingBuckets,
  useResolvePendingBuckets,
} from '@/state/pendingBuckets/pendingBuckets.hooks';
import commonClasses from '@/styles/common.module.css';
import { isNotDefined } from '@/utils/common';
import { PendingBucketsRow } from '../PendingBucketsRow/PendingBucketsRow';

export const Buckets = (): JSX.Element => {
  const { data, refetch, isLoading } = useBucketList();
  const resolvePendingBuckets = useResolvePendingBuckets();
  const pendingBuckets = usePendingBuckets();
  const refetchAfterTimeout = useDebouncedCallback(() => refetch(), 15_000);
  const isBucketCreateAccepted = useBucketCreateAccepted();

  const rows = useMemo(() => {
    if (!data?.length && !pendingBuckets?.length) return null;

    const bucketRows =
      data?.map?.((bucket, index) => (
        <BucketsRow key={bucket.bucketId} bucket={bucket} index={index} />
      )) ?? [];

    const pendingRows =
      pendingBuckets?.map?.((bucket) => (
        <PendingBucketsRow key={bucket.name} bucket={bucket} />
      )) ?? [];

    return [...bucketRows, ...pendingRows];
  }, [data, pendingBuckets]);

  useEffect(() => {
    if (pendingBuckets) {
      refetchAfterTimeout();
    }
  }, [pendingBuckets, refetchAfterTimeout]);

  useEffect(() => {
    resolvePendingBuckets(data ?? []);
  }, [data, resolvePendingBuckets]);

  if (isLoading || isNotDefined(data)) {
    return <PageLoader />;
  }

  return (
    <>
      {!rows?.length && !isBucketCreateAccepted && <BucketCreateInfo />}
      {rows?.length && (
        <Card mt={'md'}>
          <ScrollArea>
            <Table
              data-testid={'buckets-table'}
              className={commonClasses.tableTbodyHover}
            >
              <Table.Thead>
                <Table.Tr>
                  <Table.Th w={30}>{'#'}</Table.Th>
                  <Table.Th>Name</Table.Th>
                  <Table.Th>Kind</Table.Th>
                  <Table.Th>Files</Table.Th>
                  <Table.Th w={30}>{''}</Table.Th>
                </Table.Tr>
              </Table.Thead>
              {rows?.length && <Table.Tbody>{rows}</Table.Tbody>}
            </Table>
            {!rows?.length && <NoRecordsFound label="No buckets found" />}
          </ScrollArea>
        </Card>
      )}
    </>
  );
};
