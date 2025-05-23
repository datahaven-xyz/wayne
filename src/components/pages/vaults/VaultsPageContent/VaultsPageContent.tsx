import { CreateVaultButton } from '@/components/pages/vaults/CreateVaultButton';
import { Vaults } from '@/components/pages/vaults/Vaults';
import { Group } from '@mantine/core';
import type { JSX } from 'react';

export const VaultsPageContent = (): JSX.Element => {
  return (
    <>
      <Group justify="flex-end">
        <CreateVaultButton />
      </Group>
      <Vaults />
    </>
  );
};
