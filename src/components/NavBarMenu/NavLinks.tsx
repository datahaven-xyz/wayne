import {
  IconBrandMinecraft,
  IconCreditCard,
  IconDatabase,
  IconHome,
  IconTrash,
  IconUser,
} from '@tabler/icons-react';
import { type INavLink, NavLink } from '@/components/NavBarMenu/NavLink';
import { useChainConfig } from '@/hooks/useChainConfig';
import { useMobileNavbar } from '@/state/mobileNavbar';
export function NavLinks() {
  const { key } = useChainConfig();
  const { close } = useMobileNavbar();

  const NAV_ITEMS = [
    { label: 'Home', path: `/${key}`, icon: IconHome },
    {
      label: 'Buckets',
      path: `/${key}/buckets`,
      icon: IconBrandMinecraft,
    },
    { label: 'Storage', path: `/${key}/storage`, icon: IconDatabase },
    { label: 'Payments', path: `/${key}/payments`, icon: IconCreditCard },
    { label: 'Settings', path: `/${key}/settings`, icon: IconUser },
    { label: 'Trash', path: `/${key}/trash`, icon: IconTrash },
  ] satisfies INavLink[];

  return (
    <>
      {NAV_ITEMS.map((link) => {
        return <NavLink key={link.label} {...link} onClick={close} />;
      })}
    </>
  );
}
