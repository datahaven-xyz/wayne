import { Group, AppShell as MantineAppShell } from '@mantine/core';
import type { JSX } from 'react';
import { ConnectButton } from '@/components/ConnectButton/';
import { MobileMenuButton } from '@/components/MobileMenuButton/MobileMenuButton';
import { SelectedChainButtons } from '../SelectChain/SelectChainButtons';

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
        <Group
          justify={'space-between'}
          gap={'md'}
          h={'100%'}
          w={'100%'}
          pt={0}
        >
          <SelectedChainButtons />
          <ConnectButton />
        </Group>
      </Group>
    </MantineAppShell.Header>
  );
};
