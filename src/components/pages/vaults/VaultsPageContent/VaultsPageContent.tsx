'use client';
import { Group } from '@mantine/core';
import type { JSX } from 'react';
import { CreateBucketButton } from '@/components/pages/vaults/CreateVaultButton';
import { Vaults } from '@/components/pages/vaults/Vaults';

export const VaultsPageContent = (): JSX.Element => {
  return (
    <>
      <Group justify="flex-end">
        <CreateBucketButton />
      </Group>
      <Vaults />
    </>
  );
};
