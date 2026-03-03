import { Box, Stack } from '@mantine/core';
import { type JSX, useMemo } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PaginationBar } from '@/components/PaginationBar';
import {
  type DappFilesAndVirtualFolders,
  isFolder,
  isPendingFile,
  isVirtualFolder,
} from '@/services/mspService/types';
import type { HexString } from '@/types/hex';
import { useFilesPagination } from '../hooks/useFilesPagination';
import { FileCard } from './cards/FileCard';
import { FolderCard } from './cards/FolderCard';
import { PendingFileCard } from './cards/PendingFileCard';
import { VirtualFolderCard } from './cards/VirtualFolderCard';

export const FileCardStack = ({
  files,
  bucketId,
  initialPageSize = 5,
  isReadOnly = false,
  searchQuery = '',
}: {
  files: DappFilesAndVirtualFolders[];
  bucketId: HexString;
  initialPageSize?: number;
  isReadOnly?: boolean;
  searchQuery?: string;
}): JSX.Element => {
  const {
    page,
    pageSize,
    pagedItems,
    totalItems,
    setPage,
    handlePageSizeChange,
  } = useFilesPagination(files, initialPageSize, searchQuery);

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

  const hasItems = totalItems > 0;

  return (
    <Box>
      <Stack gap="md">
        {!hasItems && <NoRecordsFound label="No files found" />}
        {cardItems}
      </Stack>

      <Box mt="md">
        <PaginationBar
          totalItems={totalItems}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={handlePageSizeChange}
        />
      </Box>
    </Box>
  );
};
