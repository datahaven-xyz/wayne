import {
  IconBrandMinecraft,
  IconCreditCard,
  IconDatabase,
  IconHome,
  IconTrash,
  IconUser,
} from '@tabler/icons-react';
import { type INavLink, NavLink } from '@/components/NavBarMenu/NavLink';
import { useSelectedChainKey } from '@/state/chain/chain.hooks';
import { useMobileNavbar } from '@/state/mobileNavbar';
export function NavLinks() {
  const chainKey = useSelectedChainKey();
  const { close } = useMobileNavbar();

  const NAV_ITEMS = [
    { label: 'Home', path: `/${chainKey}`, icon: IconHome },
    {
      label: 'Buckets',
      path: `/${chainKey}/buckets`,
      icon: IconBrandMinecraft,
    },
    { label: 'Storage', path: `/${chainKey}/storage`, icon: IconDatabase },
    { label: 'Payments', path: `/${chainKey}/payments`, icon: IconCreditCard },
    { label: 'Settings', path: `/${chainKey}/settings`, icon: IconUser },
    { label: 'Trash', path: `/${chainKey}/trash`, icon: IconTrash },
  ] satisfies INavLink[];

  return (
    <>
      {NAV_ITEMS.map((link) => {
        return <NavLink key={link.label} {...link} onClick={close} />;
      })}
    </>
  );
}
