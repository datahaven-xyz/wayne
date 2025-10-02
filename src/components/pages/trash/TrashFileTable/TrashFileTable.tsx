import { Card, ScrollArea, Table } from '@mantine/core';
import type { FileEntry } from '@storagehub-sdk/msp-client';
import type { JSX } from 'react';
import { TrashFileTableRow } from '@/components/pages/trash/TrashFileTableRow';

const files: FileEntry[] = [];

export const TrashFileTable = (): JSX.Element => {
  const rows = files.map((element, index) => (
    <TrashFileTableRow key={element.name} file={element} index={index} />
  ));

  return (
    <Card mt={'md'}>
      <ScrollArea>
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th w={30}>{'#'}</Table.Th>
              <Table.Th>Name</Table.Th>
              <Table.Th>Modified</Table.Th>
              <Table.Th w={30}>{''}</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </ScrollArea>
    </Card>
  );
};
