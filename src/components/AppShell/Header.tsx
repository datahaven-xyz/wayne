import { ConnectButton } from '@/components/ConnectButton/';
import { Burger, Group, AppShell as MantineAppShell } from '@mantine/core';
import type { JSX } from 'react';

type Props = {
  opened: boolean;
  toggle: () => void;
};

export const Header = ({ opened, toggle }: Props): JSX.Element => {
  return (
    <MantineAppShell.Header>
      <Group
        justify={'space-between'}
        align={'center'}
        wrap={'nowrap'}
        pr={'md'}
        h={'100%'}
      >
        <Burger opened={opened} onClick={toggle} hiddenFrom={'md'} />
        <Group justify={'end'} gap={'md'} h={'100%'} w={'100%'}>
          <appkit-button />
          <ConnectButton />
        </Group>
      </Group>
    </MantineAppShell.Header>
  );
};
