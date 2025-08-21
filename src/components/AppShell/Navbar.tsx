import { Card, Center, AppShell as MantineAppShell } from '@mantine/core';
import { Logo } from '@/components/Logo';
import { NavLinks } from '@/components/NavBarMenu/NavLinks';

export function Navbar() {
  return (
    <MantineAppShell.Navbar>
      <Card
        mt={'xl'}
        h="100%"
        style={{
          backgroundColor: 'var(--mantine-color-other-navbar-background)',
          borderTopLeftRadius: 0,
          borderBottomLeftRadius: 0,
        }}
      >
        {/* <Logo width={200} style={{ marginLeft: isMobile ? 0 : 10 }} /> */}
        <Center mb={'lg'}>
          <Logo width={200} />
        </Center>
        <NavLinks />
      </Card>
    </MantineAppShell.Navbar>
  );
}
