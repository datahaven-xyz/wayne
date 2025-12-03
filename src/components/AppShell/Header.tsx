import { Box, Group, AppShell as MantineAppShell } from '@mantine/core';
import type { JSX } from 'react';
import { ConnectButton } from '@/components/ConnectButton/';
import { MobileMenuButton } from '@/components/MobileMenuButton/MobileMenuButton';
import { Logo } from '../Logo';
import { SelectedChainButtons } from '../SelectChain/SelectChainButtons';

export const Header = (): JSX.Element => {
  return (
    <MantineAppShell.Header>
      <Group
        pt={{ sm: 'xl', base: 'md' }}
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
          wrap="nowrap"
        >
          <Box hiddenFrom="sm" w={200}>
            <Logo />
          </Box>
          <Box visibleFrom="sm">
            <SelectedChainButtons />
          </Box>
          <ConnectButton />
        </Group>
      </Group>
    </MantineAppShell.Header>
  );
};
