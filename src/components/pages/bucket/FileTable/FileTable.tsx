import { Box, Card, ScrollArea, Table } from '@mantine/core';
import { type JSX, useMemo, useState } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PaginationBar } from '@/components/PaginationBar';
import {
  type DappFilesAndVirtualFolders,
  isFolder,
  isPendingFile,
  isVirtualFolder,
} from '@/services/mspService/types';

import { FileRow } from './rows/FileRow';
import { FolderRow } from './rows/FolderRow';
import { PendingFileRow } from './rows/PendingFileRow';
import { VirtualFolderRow } from './rows/VirtualFolderRow';

export const FileTable = ({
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

  const tableRows = useMemo(() => {
    const rows =
      pagedItems?.map((item, index) => {
        const globalIndex = (page - 1) * pageSize + index;

        if (isPendingFile(item)) {
          return <PendingFileRow key={`p-${item.name}`} file={item} />;
        }

        if (isFolder(item)) {
          return (
            <FolderRow
              key={`f-${item.name}`}
              folder={item}
              index={globalIndex}
            />
          );
        }

        if (isVirtualFolder(item)) {
          return (
            <VirtualFolderRow
              key={`vf-${item.name}`}
              vfolder={item}
              index={globalIndex}
            />
          );
        }

        return (
          <FileRow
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
      <ScrollArea>
        {!hasItems ? (
          <NoRecordsFound label="No files found" />
        ) : (
          <Table miw={720}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th w={30}>{'#'}</Table.Th>
                <Table.Th>Name</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Size</Table.Th>
                {/* <Table.Th>Uploaded</Table.Th> */}
                <Table.Th>CID</Table.Th>
                <Table.Th w={30}>{''}</Table.Th>
              </Table.Tr>
            </Table.Thead>
            {tableRows && <Table.Tbody>{tableRows}</Table.Tbody>}
          </Table>
        )}
      </ScrollArea>

      <Box mt="md">
        <PaginationBar totalPages={totalPages} page={page} onChange={setPage} />
      </Box>
    </Card>
  );
};
