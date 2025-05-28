'use client';

import { CreateVaultButton } from '@/components/pages/vaults/CreateVaultButton';
import { Vaults } from '@/components/pages/vaults/Vaults';
import { Group } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import type { JSX } from 'react';

export const VaultsPageContent = (): JSX.Element => {
  return (
    <>
      <Group justify="flex-end">
        <CreateVaultButton />
      </Group>

      <DatePickerInput
        value={null}
        onChange={(value) => console.log(value)}
        placeholder="Pick a date"
        // w={180}
        // styles={{
        //   calendarHeaderControlIcon: {
        //     width: '10px',
        //     height: '10px',
        //   },
        // }}
      />
      <Vaults />
    </>
  );
};
