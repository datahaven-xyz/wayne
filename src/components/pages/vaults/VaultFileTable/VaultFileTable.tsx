import { VaultFileTableRow } from '@/components/pages/vaults/VaultFileTableRow';
import type { VaultFile } from '@/components/pages/vaults/vaults.types';
import { Card, ScrollArea, Table } from '@mantine/core';
import type { JSX } from 'react';

const files: VaultFile[] = [
  {
    id: 1,
    name: 'File-1.png',
    size: 100,
    mimeType: 'image/png',
    uploadedAt: 1716854400,
    cid: 'Qm1234567890',
  },
  {
    id: 2,
    name: 'File-2.jpg',
    size: 200,
    mimeType: 'image/jpeg',
    uploadedAt: 1716854400,
    cid: 'Qm1234567890-2',
  },
  {
    id: 3,
    name: 'File-3.jpg',
    size: 300,
    mimeType: 'image/jpeg',
    uploadedAt: 1716854400,
    cid: 'Qm1234567890-3',
  },
];

export const VaultFileTable = (): JSX.Element => {
  const rows = files.map((element, index) => (
    <VaultFileTableRow key={element.id} file={element} index={index} />
  ));

  return (
    <Card mt={'md'}>
      <ScrollArea>
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th w={30}>{'#'}</Table.Th>
              <Table.Th>Name</Table.Th>
              <Table.Th>Size</Table.Th>
              <Table.Th>Uploaded</Table.Th>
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
