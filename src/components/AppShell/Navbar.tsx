import { Card, AppShell as MantineAppShell } from '@mantine/core';
import { NavLinks } from '@/components/NavBarMenu/NavLinks';

export function Navbar() {
  return (
    <MantineAppShell.Navbar p="md">
      <Card
        style={{
          backgroundColor: 'var(--mantine-color-other-navbar-background)',
        }}
      >
        <NavLinks />
      </Card>
    </MantineAppShell.Navbar>
  );
}
