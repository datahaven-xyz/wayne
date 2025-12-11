import type { ReactNode } from 'react';
import type { DappBucket } from '@/services/mspService/types';
import type { PendingBucket } from '@/state/pendingBuckets/pendingBuckets.atoms';
import { BucketsRow } from '../../BucketsRow';
import { PendingBucketsRow } from '../../PendingBucketsRow/PendingBucketsRow';

export function renderBucketsTableRows(
  buckets: DappBucket[] | undefined,
  pendingBuckets: PendingBucket[] | undefined,
  indexOffset: number,
) {
  const rows: ReactNode[] = [];

  buckets?.forEach((bucket, index) => {
    rows.push(
      <BucketsRow
        key={bucket.bucketId}
        bucket={bucket}
        index={indexOffset + index}
      />,
    );
  });

  pendingBuckets?.forEach((bucket) => {
    rows.push(<PendingBucketsRow key={bucket.name} bucket={bucket} />);
  });

  return rows;
}
