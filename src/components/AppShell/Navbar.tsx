import { Card, Center, AppShell as MantineAppShell } from '@mantine/core';
import { Logo } from '@/components/Logo';
import { NavLinks } from '@/components/NavBarMenu/NavLinks';

export function Navbar() {
  return (
    <MantineAppShell.Navbar>
      <Card
        mt={'xl'}
        h="90%"
        style={{
          backgroundColor: 'var(--mantine-color--navbar-card-background)',
          borderTopLeftRadius: 0,
          borderBottomLeftRadius: 0,
        }}
      >
        <Center mb={'lg'}>
          <Logo />
        </Center>
        <NavLinks />
      </Card>
    </MantineAppShell.Navbar>
  );
}
