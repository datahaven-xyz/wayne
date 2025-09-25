'use client';
import { Group } from '@mantine/core';
import type { JSX } from 'react';
import { CreateBucketButton } from '@/components/pages/bucket/CreateVaultButton';
import { Vaults } from '@/components/pages/bucket/Vaults';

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
