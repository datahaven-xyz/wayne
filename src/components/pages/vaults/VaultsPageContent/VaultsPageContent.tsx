import { CreateVaultButton } from '@/components/pages/vaults/CreateVaultButton';
import { Vaults } from '@/components/pages/vaults/Vaults';
import type { JSX } from 'react';

export const VaultsPageContent = (): JSX.Element => {
  return (
    <>
      <CreateVaultButton />
      <Vaults />
    </>
  );
};
