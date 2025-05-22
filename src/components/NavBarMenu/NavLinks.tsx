import { type INavLink, NavLink } from '@/components/NavBarMenu/NavLink';
import {
  IconBrandMinecraft,
  IconDatabase,
  IconHome,
  IconTrash,
  IconUser,
} from '@tabler/icons-react';

const NAV_ITEMS = [
  { label: 'Home', path: '/', icon: IconHome },
  { label: 'Vaults', path: '/vaults', icon: IconBrandMinecraft },
  { label: 'Storage', path: '/storage', icon: IconDatabase },
  { label: 'Account', path: '/account', icon: IconUser },
  { label: 'Trash', path: '/trash', icon: IconTrash },
] satisfies INavLink[];

export function NavLinks() {
  return (
    <>
      {NAV_ITEMS.map((link) => {
        return <NavLink key={link.label} {...link} />;
      })}
    </>
  );
}
