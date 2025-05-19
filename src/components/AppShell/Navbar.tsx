import { Logo } from '@/components/Logo';
import { NavLinks } from '@/components/NavBarMenu/NavLinks';
import { AppShell as MantineAppShell } from '@mantine/core';

export function Navbar() {
  return (
    <MantineAppShell.Navbar p="md">
      <Logo width={200} />
      <NavLinks />
    </MantineAppShell.Navbar>
  );
}
