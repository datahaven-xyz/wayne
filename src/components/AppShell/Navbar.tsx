import { AppShell as MantineAppShell } from '@mantine/core';
import { NavLinks } from '@/components/NavBarMenu/NavLinks';

export function Navbar() {
  return (
    <MantineAppShell.Navbar p="md">
      <NavLinks />
    </MantineAppShell.Navbar>
  );
}
