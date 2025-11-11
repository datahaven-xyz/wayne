import { Box, Card, Stack } from '@mantine/core';
import { type JSX, useMemo, useState } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PaginationBar } from '@/components/PaginationBar';
import {
  type DappFilesAndVirtualFolders,
  isFolder,
  isPendingFile,
  isVirtualFolder,
} from '@/services/mspService/types';
import { FileCard } from './cards/FileCard';
import { FolderCard } from './cards/FolderCard';
import { PendingFileCard } from './cards/PendingFileCard';
import { VirtualFolderCard } from './cards/VirtualFolderCard';

export const FileCardStack = ({
  files,
  bucketId,
  pageSize = 6,
}: {
  files: DappFilesAndVirtualFolders[];
  bucketId: string;
  pageSize?: number;
}): JSX.Element => {
  const [page, setPage] = useState(1);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil((files?.length ?? 0) / pageSize)),
    [files?.length, pageSize],
  );

  if (page > totalPages) {
    setPage(totalPages);
  }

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
          />
        );
      }) ?? [];

    return rows;
  }, [pagedItems, bucketId, page, pageSize]);

  const hasItems = (files?.length ?? 0) > 0;

  return (
    <Card>
      <Stack gap="md">
        {!hasItems && <NoRecordsFound label="No files found" />}
        {cardItems}
      </Stack>

      <Box mt="md">
        <PaginationBar totalPages={totalPages} page={page} onChange={setPage} />
      </Box>
    </Card>
  );
};
