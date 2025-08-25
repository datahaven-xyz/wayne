import { Group, AppShell as MantineAppShell } from '@mantine/core';
import type { JSX } from 'react';
import { ConnectButton } from '@/components/ConnectButton/';
import { MobileMenuButton } from '@/components/MobileMenuButton/MobileMenuButton';

export const Header = (): JSX.Element => {
  return (
    <MantineAppShell.Header>
      <Group
        pt={'xl'}
        justify={'space-between'}
        align={'center'}
        wrap={'nowrap'}
        px={'md'}
        h={'100%'}
      >
        <MobileMenuButton />
        <Group justify={'end'} gap={'md'} h={'100%'} w={'100%'} pt={0}>
          <ConnectButton />
        </Group>
      </Group>
    </MantineAppShell.Header>
  );
};
