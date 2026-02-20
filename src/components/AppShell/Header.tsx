import { Box, Group, AppShell as MantineAppShell } from '@mantine/core';
import type { JSX } from 'react';
import { ConnectButton } from '@/components/ConnectButton/';
import { MobileMenuButton } from '@/components/MobileMenuButton/MobileMenuButton';
import { UserBalance } from '@/components/UserBalance/UserBalance';
import { Logo } from '../Logo';
import { SelectedChainButtons } from '../SelectChain/SelectChainButtons';

export const Header = (): JSX.Element => {
  return (
    <MantineAppShell.Header>
      <Group
        py={{ sm: 'xl', base: 'md' }}
        px={{ base: 'md', sm: 'lg' }}
        justify={'space-between'}
        align={'center'}
        wrap={'nowrap'}
        h={'100%'}
      >
        <Group gap="xs" wrap="nowrap">
          <MobileMenuButton />
          <Box visibleFrom="sm">
            <SelectedChainButtons />
          </Box>
        </Group>

        <Box hiddenFrom="sm" w={140}>
          <Logo />
        </Box>

        <Group gap="sm" wrap="nowrap">
          <UserBalance />
          <ConnectButton />
        </Group>
      </Group>
    </MantineAppShell.Header>
  );
};
