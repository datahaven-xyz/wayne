'use client';

import { NavLink as MantineNavLink, type NavLinkProps } from '@mantine/core';
import type { Icon, IconProps } from '@tabler/icons-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';
import { ChainKey } from '@/config/config.constants';

export interface INavLink {
  label: string;
  icon?: ForwardRefExoticComponent<IconProps & RefAttributes<Icon>>;
  path?: string;
}

interface Props extends INavLink, Omit<NavLinkProps, 'label'> {
  onClick?: () => void;
}

export function NavLink({
  path = '',
  label,
  icon: Icon,
  onClick,
  ...other
}: Props) {
  const pathname = usePathname();

  const isActive =
    pathname === path ||
    (Object.values(ChainKey).includes(`/${path}` as ChainKey) &&
      pathname?.includes(path));

  const icon = Icon ? <Icon /> : undefined;

  return (
    <MantineNavLink
      href={path}
      component={Link}
      label={label}
      active={isActive}
      leftSection={icon}
      onClick={onClick}
      autoContrast
      styles={{
        root: {
          textTransform: 'uppercase',
          fontSize: 'var(--mantine-font-size-lg)',
          fontWeight: 500,
          marginBottom: 'var(--mantine-spacing-md)',
          '&:last-child': {
            marginBottom: 0,
          },
        },
        label: {
          fontSize: 'inherit',
          fontWeight: 'inherit',
        },
      }}
      {...other}
    />
  );
}
