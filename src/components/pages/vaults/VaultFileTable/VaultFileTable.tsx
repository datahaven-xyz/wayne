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
    transactionId:
      '0x78b848886bae52949943d02f77def597f226c6cb4d2318f1d03f4535cf03b23c',
    expirationDate: 1764679758,
    uploadedAt: 1716854400,
    lastModified: 1716854400,
    storedAt: 1716854400,
    cid: 'Qm1234567890',
  },
  {
    id: 2,
    name: 'File-2.jpg',
    size: 200,
    mimeType: 'image/jpeg',
    transactionId:
      '0x8a45047be31ce9ea819b0ce43984c31713ca5130ce79036402349b1172cbe70b',
    expirationDate: 1765370958,
    uploadedAt: 1716854400,
    lastModified: 1716854400,
    storedAt: 1716854400,
    cid: 'Qm1234567890-2',
  },
  {
    id: 3,
    name: 'File-3.jpg',
    size: 300,
    mimeType: 'image/jpeg',
    transactionId:
      '0xa21724a1720d644c18a411a9d14f8b0984aef2e523fb8c05e0b57cba9258254f',
    expirationDate: 1796906958,
    uploadedAt: 1716854400,
    lastModified: 1716854400,
    storedAt: 1716854400,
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
