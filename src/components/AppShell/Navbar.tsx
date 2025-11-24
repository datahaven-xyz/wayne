import {
  Anchor,
  Box,
  Card,
  Group,
  AppShell as MantineAppShell,
  Stack,
} from '@mantine/core';
import { Logo } from '@/components/Logo';
import { NavLinks } from '@/components/NavBarMenu/NavLinks';
import { MobileMenuButton } from '../MobileMenuButton/MobileMenuButton';
import { openTermsModal } from '../modals/TermsModal/TermsModal';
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
        <Stack mt={'auto'}>
          <Stack hiddenFrom="sm">
            <SelectedChainButtons />
          </Stack>
          <Anchor
            fw={400}
            ml={'auto'}
            fz={'sm'}
            mt={'auto'}
            component="span"
            onClick={() => openTermsModal()}
          >
            Terms and Conditions
          </Anchor>
        </Stack>
      </Card>
    </MantineAppShell.Navbar>
  );
}
