'use client';

import { VaultShareModal } from '@/components/pages/vaults/VaultShareModal';
import { VaultsRow } from '@/components/pages/vaults/VaultsRow';
import type { Vault } from '@/components/pages/vaults/vaults.types';
import commonClasses from '@/styles/common.module.css';
import { Card, ScrollArea, Table } from '@mantine/core';
import { type JSX, useState } from 'react';

// decided to hardcode here for now. No idea where we get them
const initialVaults: Vault[] = [
  {
    id: 1,
    name: 'Vault 1',
    modifiedAt: 1699959825123, // random unix timestamp in ms
    createdAt: 1696153950123, // random unix timestamp in ms
  },
  {
    id: 2,
    name: 'Vault 2',
    modifiedAt: 1699959825123, // random unix timestamp in ms
    createdAt: 1696153950123, // random unix timestamp in ms
  },
];

export const Vaults = (): JSX.Element => {
  const [vaults, setVaults] = useState<Vault[]>(initialVaults);

  const rows = vaults.map((element, index) => (
    <VaultsRow key={element.id} vault={element} index={index} />
  ));

  return (
    <>
      <VaultShareModal opened={true} onClose={() => {}} />
      <Card mt={'md'}>
        <ScrollArea>
          <Table className={commonClasses.tableTbodyHover}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th w={30}>{'#'}</Table.Th>
                <Table.Th>Name</Table.Th>
                <Table.Th>Modified on</Table.Th>
                <Table.Th w={30}>{''}</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
          </Table>
        </ScrollArea>
      </Card>
    </>
  );
};
