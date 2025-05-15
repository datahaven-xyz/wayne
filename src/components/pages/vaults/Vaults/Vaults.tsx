import { VaultsRow } from '@/components/pages/vaults/VaultsRow';
import { ScrollArea } from '@mantine/core';
import type { JSX } from 'react';

// decided to hardcode here for now. No idea where we get them
const vaults = [
  {
    id: 1,
    name: 'Vault 1',
  },
  {
    id: 2,
    name: 'Vault 2',
  },
];

export const Vaults = (): JSX.Element => {
  return (
    <ScrollArea>
      {vaults.map((vault) => (
        <VaultsRow key={vault.id} vault={vault} />
      ))}
    </ScrollArea>
  );
};
