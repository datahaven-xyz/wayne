import { Burger } from '@mantine/core';
import type { JSX } from 'react';
import { useMobileNavbar } from '@/state/mobileNavbar';

export const MobileMenuButton = (): JSX.Element => {
  const { isOpen, toggle } = useMobileNavbar();

  return (
    <Burger opened={isOpen} onClick={toggle} size={'sm'} hiddenFrom={'sm'} />
  );
};
