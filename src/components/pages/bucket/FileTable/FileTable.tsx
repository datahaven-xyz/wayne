import { ActionIcon, Box, Card, Group, ScrollArea, Table } from '@mantine/core';
import {
  IconArrowsVertical,
  IconChevronDown,
  IconChevronUp,
} from '@tabler/icons-react';
import { type JSX, useEffect, useMemo, useState } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PaginationBar } from '@/components/PaginationBar';
import {
  type DappFilesAndVirtualFolders,
  isFile,
  isFolder,
  isPendingFile,
  isVirtualFolder,
} from '@/services/mspService/types';

import { FileRow } from './rows/FileRow';
import { FolderRow } from './rows/FolderRow';
import { PendingFileRow } from './rows/PendingFileRow';
import { VirtualFolderRow } from './rows/VirtualFolderRow';

type SortField = 'name' | 'size' | null;
type SortDirection = 'asc' | 'desc';

export const FileTable = ({
  files,
  bucketId,
  initialPageSize = 10,
}: {
  files: DappFilesAndVirtualFolders[];
  bucketId: string;
  initialPageSize?: number;
}): JSX.Element => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const sortedFiles = useMemo(() => {
    if (!sortField) {
      return files;
    }

    const sorted = [...files].sort((a, b) => {
      if (sortField === 'name') {
        const nameA = a.name.toLowerCase();
        const nameB = b.name.toLowerCase();
        const comparison = nameA.localeCompare(nameB);
        return sortDirection === 'asc' ? comparison : -comparison;
      }

      if (sortField === 'size') {
        const sizeA = isFile(a) ? a.sizeBytes : 0;
        const sizeB = isFile(b) ? b.sizeBytes : 0;
        const comparison = sizeA - sizeB;
        return sortDirection === 'asc' ? comparison : -comparison;
      }

      return 0;
    });

    return sorted;
  }, [files, sortField, sortDirection]);

  const totalPages = Math.max(
    1,
    Math.ceil((sortedFiles?.length ?? 0) / pageSize),
  );

  // Reset to page 1 if current page exceeds total pages
  useEffect(() => {
    if (page > totalPages && totalPages > 0) {
      setPage(1);
    }
  }, [page, totalPages]);

  const pagedItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    return sortedFiles?.slice(start, end) ?? [];
  }, [sortedFiles, page, pageSize]);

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

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
    setPage(1);
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setPage(1);
  };

  const hasItems = (sortedFiles?.length ?? 0) > 0;

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <IconArrowsVertical size={16} style={{ opacity: 0.5 }} />;
    }
    return sortDirection === 'asc' ? (
      <IconChevronUp size={16} />
    ) : (
      <IconChevronDown size={16} />
    );
  };

  return (
    <Card>
      <ScrollArea>
        {!hasItems ? (
          <NoRecordsFound label="No files found" />
        ) : (
          <Table miw={720}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>
                  <Group
                    gap={4}
                    wrap="nowrap"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleSort('name')}
                  >
                    <ActionIcon variant="subtle" size="sm">
                      <SortIcon field="name" />
                    </ActionIcon>
                    NAME
                  </Group>
                </Table.Th>
                <Table.Th>CID</Table.Th>
                <Table.Th>STATUS</Table.Th>
                <Table.Th>
                  <Group
                    gap={4}
                    wrap="nowrap"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleSort('size')}
                  >
                    <ActionIcon variant="subtle" size="sm">
                      <SortIcon field="size" />
                    </ActionIcon>
                    SIZE
                  </Group>
                </Table.Th>
                <Table.Th w={30}>ACTIONS</Table.Th>
              </Table.Tr>
            </Table.Thead>
            {tableRows && <Table.Tbody>{tableRows}</Table.Tbody>}
          </Table>
        )}
      </ScrollArea>

      <Box mt="md">
        <PaginationBar
          totalItems={sortedFiles.length}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={handlePageSizeChange}
        />
      </Box>
    </Card>
  );
};
