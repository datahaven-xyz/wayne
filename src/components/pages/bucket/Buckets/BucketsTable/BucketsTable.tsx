'use client';
import { Card, ScrollArea, Table } from '@mantine/core';
import { useMemo } from 'react';
import { PaginationBar } from '@/components/PaginationBar';
import type { DappBucket } from '@/services/mspService/types';
import type { PendingBucket } from '@/state/pendingBuckets/pendingBuckets.atoms';
import commonClasses from '@/styles/common.module.css';
import { useBucketsPagination } from '../hooks/useBucketsPagination';
import { renderBucketsTableRows } from './BucketsTable.utils';

type Props = {
  buckets: DappBucket[];
  pendingBuckets: PendingBucket[];
  isReadOnly?: boolean;
};
export const BucketsTable = ({
  buckets,
  pendingBuckets,
  isReadOnly = false,
}: Props) => {
  const {
    page,
    pageSize,
    paginatedBuckets,
    totalBuckets,
    handlePageChange,
    handlePageSizeChange,
  } = useBucketsPagination(buckets);

  const rows = useMemo(() => {
    return renderBucketsTableRows(
      paginatedBuckets,
      pendingBuckets,
      (page - 1) * pageSize,
      isReadOnly,
    );
  }, [paginatedBuckets, pendingBuckets, page, pageSize, isReadOnly]);

  return (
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
          {rows?.length ? <Table.Tbody>{rows}</Table.Tbody> : null}
        </Table>
      </ScrollArea>
      {rows?.length ? (
        <PaginationBar
          totalItems={totalBuckets}
          page={page}
          pageSize={pageSize}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      ) : null}
    </Card>
  );
};
