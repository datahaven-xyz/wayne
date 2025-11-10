import { Box, Card, Group, AppShell as MantineAppShell } from '@mantine/core';
import { Logo } from '@/components/Logo';
import { NavLinks } from '@/components/NavBarMenu/NavLinks';
import { MobileMenuButton } from '../MobileMenuButton/MobileMenuButton';
import { SelectedChainButtons } from '../SelectChain/SelectChainButtons';
import classes from './Navbar.module.css';

export function Navbar() {
  return (
    <MantineAppShell.Navbar>
      <Card className={classes.NavbarCard}>
        <Group mb={'md'} h={64} wrap="nowrap">
          <MobileMenuButton />
          <Box w={200}>
            <Logo />
          </Box>
        </Group>
        <NavLinks />
        <Box mt={'auto'} hiddenFrom="sm">
          <SelectedChainButtons />
        </Box>
      </Card>
    </MantineAppShell.Navbar>
  );
}
