import {
  IconBrandMinecraft,
  IconCreditCard,
  IconDatabase,
  IconHome,
  IconTrash,
  IconUser,
} from '@tabler/icons-react';
import { type INavLink, NavLink } from '@/components/NavBarMenu/NavLink';
import { useMobileNavbar } from '@/state/mobileNavbar';

const NAV_ITEMS = [
  { label: 'Home', path: '/', icon: IconHome },
  { label: 'Vaults', path: '/vaults', icon: IconBrandMinecraft },
  { label: 'Storage', path: '/storage', icon: IconDatabase },
  { label: 'Payments', path: '/payments', icon: IconCreditCard },
  { label: 'Settings', path: '/settings', icon: IconUser },
  { label: 'Trash', path: '/trash', icon: IconTrash },
] satisfies INavLink[];

export function NavLinks() {
  const { close } = useMobileNavbar();

  return (
    <>
      {NAV_ITEMS.map((link) => {
        return <NavLink key={link.label} {...link} onClick={close} />;
      })}
    </>
  );
}
