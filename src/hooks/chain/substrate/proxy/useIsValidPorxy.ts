'use client';
import { useMemo } from 'react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import {
  type ProxyType,
  STORAGE_PROXY_TYPES,
} from '@/hooks/chain/substrate/proxy/proxy.constants';
import { areProxiesValidForAddressByType } from '@/hooks/chain/substrate/proxy/proxy.utils';
import { useProxyAccounts } from '@/hooks/chain/substrate/proxy/useProxyAccounts';

interface Props {
  type: ProxyType | Readonly<ProxyType[]>;
  address?: string;
  proxiedAddress?: string;
}

function useIsValidProxy({
  type,
  address,
  proxiedAddress,
}: Props): boolean | undefined {
  const proxies = useProxyAccounts(proxiedAddress);

  return useMemo(() => {
    if (!address || !proxiedAddress || !proxies) {
      return;
    }

    return areProxiesValidForAddressByType(type, address, proxies);
  }, [address, proxiedAddress, proxies, type]);
}

// ts-unused-exports:disable-next-line
export function useIsValidStorageProxy(
  proxiedAddress?: string,
): boolean | undefined {
  const { address } = useWallet();

  return useIsValidProxy({
    type: STORAGE_PROXY_TYPES,
    address,
    proxiedAddress,
  });
}
