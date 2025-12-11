import { useEffect, useMemo, useState } from 'react';
import type { DappBucket } from '@/services/mspService/types';

const DEFAULT_PAGE_SIZE = 10;

export function useBucketsPagination(buckets?: DappBucket[]) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const totalBuckets = buckets?.length ?? 0;

  const paginatedBuckets = useMemo(() => {
    if (!buckets?.length) return [];
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    return buckets.slice(start, end);
  }, [buckets, page, pageSize]);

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
    setPage(nextPage);
  };

  const handlePageSizeChange = (nextSize: number) => {
    if (nextSize === pageSize) return;
    setPageSize(nextSize);
    setPage(1);
  };

  return {
    paginatedBuckets,
    page,
    pageSize,
    setPage,
    setPageSize,
    totalBuckets,
    handlePageSizeChange,
    handlePageChange,
  };
}
