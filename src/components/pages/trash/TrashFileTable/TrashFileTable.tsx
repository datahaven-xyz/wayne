import { Card, ScrollArea, Table } from '@mantine/core';
import type { JSX } from 'react';
import type { BucketFile } from '@/components/pages/bucket/bucket.types';
import { TrashFileTableRow } from '@/components/pages/trash/TrashFileTableRow';

const files: BucketFile[] = [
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
];

export const TrashFileTable = (): JSX.Element => {
  const rows = files.map((element, index) => (
    <TrashFileTableRow key={element.id} file={element} index={index} />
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
