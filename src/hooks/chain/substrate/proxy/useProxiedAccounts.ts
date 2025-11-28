'use client';
import { useMemo } from 'react';
import { ProxyType } from '@/hooks/chain/substrate/proxy/proxy.constants';
import {
  type ProxiedAccount,
  useAllProxies,
} from '@/hooks/chain/substrate/proxy/useAllProxies';

const whitelist: ProxyType[] = [ProxyType.Any, ProxyType.NonTransfer];

export function useProxiedAccounts(
  address?: string,
  proxyTypes?: ProxyType[],
): {
  accounts: ProxiedAccount[] | undefined;
  isLoading: boolean;
} {
  const { data: allProxies, isLoading } = useAllProxies({ enabled: !!address });

  const accounts = useMemo(() => {
    if (!allProxies || !address) return;

    if (!allProxies?.[address]) {
      return [];
    }

    if (proxyTypes?.length) {
      return allProxies[address].filter((proxy) =>
        proxyTypes.some((proxyType) =>
          isProxyTypeNeeded(proxyType, proxy.proxyType),
        ),
      );
    }

    return allProxies[address];
  }, [allProxies, address, proxyTypes]);

  return {
    accounts,
    isLoading: isLoading || (!!address && !isLoading && !accounts),
  };
}

function isProxyTypeNeeded(
  proxyToLook: ProxyType,
  currentProxyType: ProxyType,
): boolean {
  return (
    proxyToLook === currentProxyType || whitelist.includes(currentProxyType)
  );
}
