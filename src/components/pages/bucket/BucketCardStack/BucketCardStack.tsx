import { Box, Card, Stack } from '@mantine/core';
import type { JSX } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PaginationBar } from '@/components/PaginationBar';
import type { DappBucket } from '@/services/mspService/types';
import type { PendingBucket } from '@/state/pendingBuckets/pendingBuckets.atoms';
import { BucketCard } from './cards/BucketCard';
import { PendingBucketCard } from './cards/PendingBucketCard';

type BucketCardStackProps = {
  buckets: DappBucket[];
  pendingBuckets: PendingBucket[];
  page: number;
  pageSize: number;
  totalBuckets: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

export const BucketCardStack = ({
  buckets,
  pendingBuckets,
  page,
  pageSize,
  totalBuckets,
  onPageChange,
  onPageSizeChange,
}: BucketCardStackProps): JSX.Element => {
  const hasBuckets = buckets?.length > 0;
  const hasPending = pendingBuckets?.length > 0;
  const shouldShowPagination = totalBuckets > 0;

  return (
    <Card mt="md">
      <Stack gap="md">
        {!hasBuckets && !hasPending && (
          <NoRecordsFound label="No buckets found" />
        )}

        {buckets?.map((bucket, index) => (
          <BucketCard
            key={bucket.bucketId}
            bucket={bucket}
            index={(page - 1) * pageSize + index}
          />
        ))}

        {pendingBuckets?.map((bucket) => (
          <PendingBucketCard key={bucket.name} bucket={bucket} />
        ))}
      </Stack>

      {shouldShowPagination && (
        <Box mt="md">
          <PaginationBar
            totalItems={totalBuckets}
            page={page}
            pageSize={pageSize}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
          />
        </Box>
      )}
    </Card>
  );
};
