'use client';
import { Box, Card, LoadingOverlay, ScrollArea, Table } from '@mantine/core';
import { useDebouncedCallback } from '@mantine/hooks';
import { type JSX, useEffect, useMemo, useState, useTransition } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PageLoader } from '@/components/PageLoader';
import { PaginationBar } from '@/components/PaginationBar';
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

const DEFAULT_PAGE_SIZE = 10;

export const Buckets = (): JSX.Element => {
  const { data, refetch, isLoading } = useBucketList();
  const resolvePendingBuckets = useResolvePendingBuckets();
  const pendingBuckets = usePendingBuckets();
  const refetchAfterTimeout = useDebouncedCallback(() => refetch(), 15_000);
  const isBucketCreateAccepted = useBucketCreateAccepted();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [isPageTransitionPending, startPageTransition] = useTransition();

  const totalBuckets = data?.length ?? 0;

  const paginatedBuckets = useMemo(() => {
    if (!data?.length) return [];
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    return data.slice(start, end);
  }, [data, page, pageSize]);

  const bucketRows = useMemo(() => {
    if (!paginatedBuckets.length) return [];

    return paginatedBuckets.map((bucket, index) => (
      <BucketsRow
        key={bucket.bucketId}
        bucket={bucket}
        index={(page - 1) * pageSize + index}
      />
    ));
  }, [paginatedBuckets, page, pageSize]);

  const pendingRows = useMemo(() => {
    return (
      pendingBuckets?.map?.((bucket) => (
        <PendingBucketsRow key={bucket.name} bucket={bucket} />
      )) ?? []
    );
  }, [pendingBuckets]);

  const rows = useMemo(() => {
    if (!bucketRows.length && !pendingRows.length) return null;
    return [...bucketRows, ...pendingRows];
  }, [bucketRows, pendingRows]);

  useEffect(() => {
    if (pendingBuckets) {
      refetchAfterTimeout();
    }
  }, [pendingBuckets, refetchAfterTimeout]);

  useEffect(() => {
    resolvePendingBuckets(data ?? []);
  }, [data, resolvePendingBuckets]);

  useEffect(() => {
    if (!totalBuckets) {
      if (page !== 1) {
        setPage(1);
      }
      return;
    }

    const maxPage = Math.max(1, Math.ceil(totalBuckets / pageSize));
    if (page > maxPage) {
      setPage(maxPage);
    }
  }, [page, pageSize, totalBuckets]);

  const handlePageChange = (nextPage: number) => {
    if (nextPage === page) return;
    startPageTransition(() => {
      setPage(nextPage);
    });
  };

  const handlePageSizeChange = (nextSize: number) => {
    startPageTransition(() => {
      setPageSize(nextSize);
      setPage(1);
    });
  };

  if (isLoading || isNotDefined(data)) {
    return <PageLoader />;
  }

  const hasRows = Boolean(rows?.length);
  const shouldShowPagination = totalBuckets > 0;

  return (
    <>
      {!hasRows && !isBucketCreateAccepted && <BucketCreateInfo />}
      {hasRows && (
        <Card mt={'md'}>
          <Box pos="relative">
            <LoadingOverlay
              visible={isPageTransitionPending}
              zIndex={1}
              overlayProps={{ radius: 'sm', blur: 1 }}
            />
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
          </Box>
          {shouldShowPagination && (
            <PaginationBar
              totalItems={totalBuckets}
              page={page}
              pageSize={pageSize}
              onPageChange={handlePageChange}
              onPageSizeChange={handlePageSizeChange}
            />
          )}
        </Card>
      )}
    </>
  );
};
