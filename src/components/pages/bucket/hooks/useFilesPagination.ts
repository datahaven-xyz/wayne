import { useEffect, useMemo, useRef, useState } from 'react';
import type { DappFilesAndVirtualFolders } from '@/services/mspService/types';

export function useFilesPagination(
  files: DappFilesAndVirtualFolders[],
  initialPageSize: number,
  searchQuery: string,
) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const prevSearchRef = useRef(searchQuery);

  if (prevSearchRef.current !== searchQuery) {
    prevSearchRef.current = searchQuery;
    setPage(1);
  }

  const totalPages = Math.max(1, Math.ceil(files.length / pageSize));

  useEffect(() => {
    if (page > totalPages) {
      setPage(1);
    }
  }, [page, totalPages]);

  const pagedItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    return files.slice(start, end);
  }, [files, page, pageSize]);

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setPage(1);
  };

  return {
    page,
    pageSize,
    pagedItems,
    totalItems: files.length,
    setPage,
    handlePageSizeChange,
  };
}
