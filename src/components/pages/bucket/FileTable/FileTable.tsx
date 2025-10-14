import { Card, ScrollArea, Table } from '@mantine/core';
import type { JSX } from 'react';
import { FileTableRow } from '@/components/pages/bucket/FileTableRow';
import type { DappFilesAndVirtualFolders } from '@/services/mspService/types';

export const FileTable = ({
  files,
}: {
  files: DappFilesAndVirtualFolders[];
}): JSX.Element => {
  const rows = files?.map((element, index) => {
    return <FileTableRow key={element.name} file={element} index={index} />;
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
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </ScrollArea>
    </Card>
  );
};
