import {
  IconBrandMinecraft,
  IconCreditCard,
  // IconDatabase,
  IconHome,
  // IconTrash,
  IconUser,
} from '@tabler/icons-react';
import { type INavLink, NavLink } from '@/components/NavBarMenu/NavLink';
import { useChainConfig } from '@/hooks/useChainConfig';
import { useMobileNavbar } from '@/state/mobileNavbar';
import { PageKeys } from '@/config/pages.config';

export function NavLinks() {
  const { key } = useChainConfig();
  const { close } = useMobileNavbar();

  const NAV_ITEMS = [
    { label: 'Home', path: `/${key}`, icon: IconHome },
    {
      label: 'Buckets',
      path: `/${key}/${PageKeys.BUCKETS}`,
      icon: IconBrandMinecraft,
    },
    // { label: 'Storage', path: `/${key}/${PageKeys.STORAGE}`, icon: IconDatabase },
    { label: 'Payments', path: `/${key}/${PageKeys.PAYMENTS}`, icon: IconCreditCard },
    { label: 'Settings', path: `/${key}/${PageKeys.SETTINGS}`, icon: IconUser },
    // { label: 'Trash', path: `/${key}/${PageKeys.TRASH}`, icon: IconTrash },
  ] satisfies INavLink[];

  return (
    <>
      {NAV_ITEMS.map((link) => {
        return <NavLink key={link.label} {...link} onClick={close} />;
      })}
    </>
  );
}
