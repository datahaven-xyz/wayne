'use client';

import type { StorageKey } from '@polkadot/types';

import type { AnyTuple, Codec } from '@polkadot/types/types';
import { type UseQueryResult, useQuery } from '@tanstack/react-query';
import type { ProxyType } from '@/hooks/chain/substrate/proxy/proxy.constants';
import { useApi } from '@/hooks/chain/substrate/useApi';
import { useChainConfig } from '@/hooks/useChainConfig';

export type ProxiedAccount = { address: string; proxyType: ProxyType };
type ProxiesEntriesIndexed = Record<string, ProxiedAccount[]>;

function transform(
  entries: [StorageKey<AnyTuple>, Codec][] | undefined,
): ProxiesEntriesIndexed {
  const result: ProxiesEntriesIndexed = {};

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useAllProxies.ts:18 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* entries = ');
  console.log(entries);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  entries?.forEach((entry) => {
    if (!entry.length) return;

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ useAllProxies.ts:30 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* entry = ');
    console.log(entry);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    entry[1]?.[0]?.forEach(({ delegate, delay, proxyType: type }) => {
      const address = entry[0]?.args[0].toString();
      const proxyType = type.toString() as ProxyType;
      const delayed = delay.toNumber();
      const delegated = delegate.toString();

      if (!result[delegated]) {
        result[delegated] = [];
      }

      if (!delayed && address) {
        result[delegated].push({ address, proxyType });
      }
    });
  });

  return result;
}

export function useAllProxies({
  enabled = true,
}: {
  enabled?: boolean;
} = {}): UseQueryResult<ProxiesEntriesIndexed | undefined, Error> {
  const api = useApi();
  const { key } = useChainConfig();

  return useQuery<ProxiesEntriesIndexed | undefined>({
    queryKey: ['all-proxies', key],
    queryFn: async () => {
      const res = await api?.query.proxy.proxies.entries();

      return res ? transform(res) : undefined;
    },
    enabled: !!api && enabled,
  });
}
