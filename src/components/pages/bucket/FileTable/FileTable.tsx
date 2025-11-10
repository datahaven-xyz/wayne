import { Card, ScrollArea, Stack, Table } from '@mantine/core';
import { type JSX, useMemo, useState } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PaginationBar } from '@/components/PaginationBar';
import { FileTableRow } from '@/components/pages/bucket/FileTableRow';
import {
  type DappFilesAndVirtualFolders,
  isPendingFile,
} from '@/services/mspService/types';
import { FileCardRow } from '../FileCardRow';
import { PendingFileCardRow } from '../PendingFileCardRow';
import { PendingFileTableRow } from '../PendingFileTableRow/PendingFileTableRow';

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
      pagedItems?.map((element, index) => {
        if (isPendingFile(element)) {
          return (
            <PendingFileTableRow key={`p-${element.name}`} file={element} />
          );
        }

        return (
          <FileTableRow
            key={element.name}
            file={element}
            index={(page - 1) * pageSize + index}
            bucketId={bucketId}
          />
        );
      }) ?? [];

    return rows;
  }, [pagedItems, bucketId, page, pageSize]);

  const hasItems = (files?.length ?? 0) > 0;

  return (
    <Card>
      <Stack gap="md" hiddenFrom="sm">
        {!hasItems && <NoRecordsFound label="No files found" />}
        {pagedItems?.map((file, i) =>
          isPendingFile(file) ? (
            <PendingFileCardRow key={`pc-${file.name}`} file={file} />
          ) : (
            <FileCardRow
              key={`fc-${file.name}`}
              file={file}
              index={(page - 1) * pageSize + i}
              bucketId={bucketId}
            />
          ),
        )}
      </Stack>

      <ScrollArea visibleFrom="sm">
        {!hasItems ? (
          <NoRecordsFound label="No files found" />
        ) : (
          <>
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
          </>
        )}
      </ScrollArea>
      <PaginationBar totalPages={totalPages} page={page} onChange={setPage} />
    </Card>
  );
};
