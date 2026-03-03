import { Box, Stack } from '@mantine/core';
import { type JSX, useEffect, useMemo, useState } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PaginationBar } from '@/components/PaginationBar';
import {
  type DappFilesAndVirtualFolders,
  isFolder,
  isPendingFile,
  isVirtualFolder,
} from '@/services/mspService/types';
import type { HexString } from '@/types/hex';
import { FileCard } from './cards/FileCard';
import { FolderCard } from './cards/FolderCard';
import { PendingFileCard } from './cards/PendingFileCard';
import { VirtualFolderCard } from './cards/VirtualFolderCard';

export const FileCardStack = ({
  files,
  bucketId,
  initialPageSize = 5,
  isReadOnly = false,
}: {
  files: DappFilesAndVirtualFolders[];
  bucketId: HexString;
  initialPageSize?: number;
  isReadOnly?: boolean;
}): JSX.Element => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const totalPages = Math.max(1, Math.ceil((files?.length ?? 0) / pageSize));

  useEffect(() => {
    if (page > totalPages && totalPages > 0) {
      setPage(1);
    }
  }, [page, totalPages]);

  const pagedItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    return files?.slice(start, end) ?? [];
  }, [files, page, pageSize]);

  const cardItems = useMemo(() => {
    const rows =
      pagedItems?.map((item, index) => {
        const globalIndex = (page - 1) * pageSize + index;

        if (isPendingFile(item)) {
          return <PendingFileCard key={`p-${item.name}`} file={item} />;
        }

        if (isFolder(item)) {
          return (
            <FolderCard
              key={`f-${item.name}`}
              folder={item}
              index={globalIndex}
            />
          );
        }

        if (isVirtualFolder(item)) {
          return (
            <VirtualFolderCard
              key={`vf-${item.name}`}
              vfolder={item}
              index={globalIndex}
            />
          );
        }

        return (
          <FileCard
            key={`file-${item.name}`}
            file={item}
            index={globalIndex}
            bucketId={bucketId}
            isReadOnly={isReadOnly}
          />
        );
      }) ?? [];

    return rows;
  }, [pagedItems, bucketId, page, pageSize, isReadOnly]);

  const hasItems = (files?.length ?? 0) > 0;

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setPage(1);
  };

  return (
    <Box>
      <Stack gap="md">
        {!hasItems && <NoRecordsFound label="No files found" />}
        {cardItems}
      </Stack>

      <Box mt="md">
        <PaginationBar
          totalItems={files.length}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={handlePageSizeChange}
        />
      </Box>
    </Box>
  );
};
