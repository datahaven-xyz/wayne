import { Card, AppShell as MantineAppShell } from '@mantine/core';
import { NavLinks } from '@/components/NavBarMenu/NavLinks';

export function Navbar() {
  return (
    <MantineAppShell.Navbar p={0}>
      <Card
        m={0}
        h="100%"
        style={{
          backgroundColor: 'var(--mantine-color-other-navbar-background)',
          borderTopLeftRadius: 0,
          borderBottomLeftRadius: 0,
        }}
      >
        <NavLinks />
      </Card>
    </MantineAppShell.Navbar>
  );
}
