import {
  type Icon,
  IconClipboardList,
  // IconBrandMinecraft,
  IconCreditCard,
  IconHome,
  IconUser,
} from '@tabler/icons-react';
import { useMemo } from 'react';
import { NavLink } from '@/components/NavBarMenu/NavLink';
import { PageKeys } from '@/config/pages.config';
import { env } from '@/env.mjs';
import { useChainConfig } from '@/hooks/useChainConfig';
import { useMobileNavbar } from '@/state/mobileNavbar';

type NavItem = {
  label: string;
  path: string;
  icon: Icon;
  pageKey: string;
};

export function NavLinks() {
  const { key } = useChainConfig();
  const { close } = useMobileNavbar();

  const NAV_ITEMS = useMemo(() => {
    return [
      {
        label: 'Home',
        path: `/${key}`,
        icon: IconHome,
        pageKey: PageKeys.HOME,
      },
      // {
      //   label: 'Buckets',
      //   path: `/${key}/${PageKeys.BUCKETS}`,
      //   icon: IconBrandMinecraft,
      //   pageKey: PageKeys.BUCKETS,
      // },
      {
        label: 'Overview',
        path: `/${key}/${PageKeys.OVERVIEW}`,
        icon: IconClipboardList,
        pageKey: PageKeys.OVERVIEW,
      },

      // { label: 'Storage', path: `/${key}/${PageKeys.STORAGE}`, icon: IconDatabase },
      {
        label: 'Payments',
        path: `/${key}/${PageKeys.PAYMENTS}`,
        icon: IconCreditCard,
        pageKey: PageKeys.PAYMENTS,
      },
      {
        label: 'Settings',
        path: `/${key}/${PageKeys.SETTINGS}`,
        icon: IconUser,
        pageKey: PageKeys.SETTINGS,
      },
      // { label: 'Trash', path: `/${key}/${PageKeys.TRASH}`, icon: IconTrash },
    ].filter((item) => {
      return !env.NEXT_PUBLIC_PAGES_DISABLED?.some(
        (disabled) =>
          disabled.chainKey === key && disabled.pageKey === item.pageKey,
      );
    }) satisfies NavItem[];
  }, [key]);

  return (
    <>
      {NAV_ITEMS.map((link) => {
        const { pageKey: _pageKey, ...navLinkProps } = link;
        return <NavLink key={link.label} {...navLinkProps} onClick={close} />;
      })}
    </>
  );
}
