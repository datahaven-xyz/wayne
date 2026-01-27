import {
  ActionIcon,
  Box,
  Card,
  Center,
  ScrollArea,
  Table,
  UnstyledButton,
} from '@mantine/core';
import { type JSX, useEffect, useMemo, useState } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PaginationBar } from '@/components/PaginationBar';
import type { DappFilesAndVirtualFolders } from '@/services/mspService/types';

import { FileTableRows } from './FileTableRows';
import { SortIcon } from './SortIcon';
import {
  dedupeFilesByStatus,
  type SortDirection,
  type SortField,
  sortFiles,
} from './sorting.utils';

export const FileTable = ({
  files,
  bucketId,
  initialPageSize = 10,
  isReadOnly = false,
}: {
  files: DappFilesAndVirtualFolders[];
  bucketId: string;
  initialPageSize?: number;
  isReadOnly?: boolean;
}): JSX.Element => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const sortedFiles = useMemo(() => {
    const filteredFiles = dedupeFilesByStatus(files);
    return sortFiles(filteredFiles, sortField, sortDirection);
  }, [files, sortField, sortDirection]);

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ FileTable.tsx:39 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* sortedFiles = ');
  console.log(sortedFiles);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  const totalPages = Math.max(1, Math.ceil(sortedFiles.length / pageSize));

  useEffect(() => {
    if (page > totalPages) {
      setPage(1);
    }
  }, [page, totalPages]);

  const pagedItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    return sortedFiles.slice(start, end);
  }, [sortedFiles, page, pageSize]);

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

  const hasItems = sortedFiles.length > 0;

  const handleSortKeyDown = (field: SortField, event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleSort(field);
    }
  };

  return (
    <Card data-testid="file-table">
      <ScrollArea>
        {!hasItems ? (
          <Center py="xl">
            <NoRecordsFound label="No files found" />
          </Center>
        ) : (
          <Table miw={720}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>
                  <UnstyledButton
                    onClick={() => handleSort('name')}
                    onKeyDown={(e) => handleSortKeyDown('name', e)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      cursor: 'pointer',
                      fontWeight: sortField === 'name' ? 700 : 400,
                    }}
                    aria-label={`Sort by name ${sortField === 'name' ? (sortDirection === 'asc' ? 'descending' : 'ascending') : 'ascending'}`}
                  >
                    <ActionIcon
                      component="span"
                      variant="subtle"
                      size="sm"
                      aria-hidden="true"
                    >
                      <SortIcon
                        field="name"
                        sortField={sortField}
                        sortDirection={sortDirection}
                      />
                    </ActionIcon>
                    NAME
                  </UnstyledButton>
                </Table.Th>
                <Table.Th>CID</Table.Th>
                <Table.Th>STATUS</Table.Th>
                <Table.Th>UPLOADED</Table.Th>
                <Table.Th>
                  <UnstyledButton
                    onClick={() => handleSort('size')}
                    onKeyDown={(e) => handleSortKeyDown('size', e)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      cursor: 'pointer',
                      fontWeight: sortField === 'size' ? 700 : 400,
                    }}
                    aria-label={`Sort by size ${sortField === 'size' ? (sortDirection === 'asc' ? 'descending' : 'ascending') : 'ascending'}`}
                  >
                    <ActionIcon
                      component="span"
                      variant="subtle"
                      size="sm"
                      aria-hidden="true"
                    >
                      <SortIcon
                        field="size"
                        sortField={sortField}
                        sortDirection={sortDirection}
                      />
                    </ActionIcon>
                    SIZE
                  </UnstyledButton>
                </Table.Th>
                <Table.Th w={30}>ACTIONS</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              <FileTableRows
                items={pagedItems}
                bucketId={bucketId}
                page={page}
                pageSize={pageSize}
                isReadOnly={isReadOnly}
              />
            </Table.Tbody>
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
