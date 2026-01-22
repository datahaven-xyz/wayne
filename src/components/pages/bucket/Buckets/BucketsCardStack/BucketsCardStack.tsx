import { Stack } from '@mantine/core';
import { PaginationBar } from '@/components/PaginationBar';
import type { DappBucket } from '@/services/mspService/types';
import type { PendingBucket } from '@/state/pendingBuckets/pendingBuckets.atoms';
import { useBucketsPagination } from '../hooks/useBucketsPagination';
import { BucketCard, PendingBucketCard } from './cards';

type Props = {
  buckets: DappBucket[];
  pendingBuckets: PendingBucket[];
  isReadOnly?: boolean;
};

export const BucketsCardStack = ({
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

  return (
    <Stack gap={'md'}>
      {paginatedBuckets.map((bucket, index) => {
        return (
          <BucketCard
            bucket={bucket}
            index={(page - 1) * pageSize + index}
            key={bucket.bucketId}
            isReadOnly={isReadOnly}
          />
        );
      })}
      {pendingBuckets?.map((bucket) => {
        return <PendingBucketCard bucket={bucket} key={bucket.name} />;
      })}

      {paginatedBuckets.length || pendingBuckets.length ? (
        <PaginationBar
          totalItems={totalBuckets}
          page={page}
          pageSize={pageSize}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      ) : null}
    </Stack>
  );
};
