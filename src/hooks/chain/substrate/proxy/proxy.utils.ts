import type { ProxyType } from '@/hooks/chain/substrate/proxy/proxy.constants';
import type { AccountProxy } from '@/hooks/chain/substrate/proxy/useProxyAccounts';

export function areProxiesValidForAddressByType(
  type: ProxyType | Readonly<ProxyType[]>,
  address: string,
  proxies: AccountProxy[],
): boolean {
  const types = Array.isArray(type) ? type : [type];

  return proxies.some(
    (proxy) =>
      !proxy.delay &&
      proxy.delegate === address &&
      types.includes(proxy.proxyType as ProxyType),
  );
}
