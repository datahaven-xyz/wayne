import { ConnectButton } from '@/components/ConnectButton/';
import { Logo } from '@/components/Logo';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { Burger, Group, AppShell as MantineAppShell } from '@mantine/core';

import type { JSX } from 'react';

type Props = {
  opened: boolean;
  toggle: () => void;
};

export const Header = ({ opened, toggle }: Props): JSX.Element => {
  const { base: isMobile } = useMediaQuery();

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
        <Logo width={200} style={{ marginLeft: isMobile ? 0 : 10 }} />
        <Group justify={'end'} gap={'md'} h={'100%'} w={'100%'}>
          <ConnectButton />
        </Group>
      </Group>
    </MantineAppShell.Header>
  );
};
