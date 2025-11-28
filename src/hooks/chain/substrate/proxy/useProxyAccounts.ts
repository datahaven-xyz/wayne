'use client';

import type { u128, Vec } from '@polkadot/types';
import type { PalletProxyProxyDefinition } from '@polkadot/types/lookup';
import type { ITuple } from '@polkadot/types/types';
import type { Address } from 'viem';
import { useApi } from '@/hooks/chain/substrate/useApi';
import { useApiCall } from '@/hooks/chain/substrate/useApiCall';

export interface AccountProxy {
  delegate: Address;
  proxyType: string;
  proxyTypeIndex: number;
  delay: number;
}

function transformProxies(
  value: ITuple<[Vec<PalletProxyProxyDefinition>, u128]>,
): AccountProxy[] {
  return value[0].map((proxy) => {
    return {
      delegate: proxy.delegate.toString() as Address,
      proxyType: proxy.proxyType.toString(),
      proxyTypeIndex: proxy.proxyType.toNumber(),
      delay: proxy.delay.toNumber(),
    };
  });
}

export function useProxyAccounts(address?: string): AccountProxy[] | undefined {
  const api = useApi();

  return useApiCall(
    api?.query.proxy.proxies,
    [address || undefined],
    transformProxies,
  );
}
