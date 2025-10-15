import { Card, ScrollArea, Table } from '@mantine/core';
import type { JSX } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { FileTableRow } from '@/components/pages/bucket/FileTableRow';
import type { DappFilesAndVirtualFolders } from '@/services/mspService/types';

export const FileTable = ({
  files,
  bucketId,
}: {
  files: DappFilesAndVirtualFolders[];
  bucketId: string;
}): JSX.Element => {
  const rows = files?.map((element, index) => {
    return (
      <FileTableRow
        key={element.name}
        file={element}
        index={index}
        bucketId={bucketId}
      />
    );
  });

  return (
    <Card mt={'md'}>
      <ScrollArea>
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th w={30}>{'#'}</Table.Th>
              <Table.Th>Name</Table.Th>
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
