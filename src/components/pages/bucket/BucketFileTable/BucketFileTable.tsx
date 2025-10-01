import { Card, ScrollArea, Table } from '@mantine/core';
import type { FileEntry } from '@storagehub-sdk/msp-client';
import type { JSX } from 'react';
import { BucketFileTableRow } from '@/components/pages/bucket/BucketFileTableRow';

export const BucketFileTable = ({
  files,
}: {
  files: FileEntry[];
}): JSX.Element => {
  const rows = files?.map((element, index) => {
    if (element.type === 'folder') {
      return (
        <BucketFileTableRow key={element.name} file={element} index={index} />
      );
    }

    return (
      <BucketFileTableRow key={element.name} file={element} index={index} />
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
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </ScrollArea>
    </Card>
  );
};
