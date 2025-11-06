import { Card, ScrollArea, Table } from '@mantine/core';
import { type JSX, useMemo } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { FileTableRow } from '@/components/pages/bucket/FileTableRow';
import {
  type DappFilesAndVirtualFolders,
  isPendingFile,
} from '@/services/mspService/types';
import { PendingFileTableRow } from '../PendingFileTableRow/PendingFileTableRow';

export const FileTable = ({
  files,
  bucketId,
}: {
  files: DappFilesAndVirtualFolders[];
  bucketId: string;
}): JSX.Element => {
  const rows = useMemo(() => {
    const fileRows =
      files?.map((element, index) => {
        if (isPendingFile(element)) {
          return <PendingFileTableRow key={element.name} file={element} />;
        }

        return (
          <FileTableRow
            key={element.name}
            file={element}
            index={index}
            bucketId={bucketId}
          />
        );
      }) ?? [];

    return fileRows;
  }, [files, bucketId]);

  return (
    <Card mt={'md'}>
      <ScrollArea>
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
          {rows && <Table.Tbody>{rows}</Table.Tbody>}
        </Table>
        {!rows?.length && <NoRecordsFound label="No files found" />}
      </ScrollArea>
    </Card>
  );
};
