'use client';

import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useApi } from '@/hooks/chain/substrate/useApi';
import type { DappPaymentStream } from '@/services/mspService/types';
import { PROVIDER_STATUS_PRIORITY } from '@/utils/provider';
import type { ProviderEntry, ProviderMetadata, ProviderRole } from './types';
import { fetchProviderMetadata } from './useProviderMetadata.utils';

interface UseProviderMetadataResult {
  providers: Record<string, ProviderMetadata>;
  isLoading: boolean;
}

export function useProviderMetadata(
  streams: DappPaymentStream[] | undefined,
): UseProviderMetadataResult {
  const api = useApi();

  const entries = useMemo<ProviderEntry[]>(() => {
    if (!streams?.length) {
      return [];
    }

    const seen = new Map<string, ProviderRole>();
    streams.forEach((stream) => {
      if (stream.provider) {
        if (!seen.has(stream.provider)) {
          seen.set(stream.provider, stream.providerType);
        }
      }
    });

    return Array.from(seen.entries()).map(([address, role]) => ({
      address,
      role,
    }));
  }, [streams]);

  const queryEnabled = Boolean(api && entries.length);

  const { data, isLoading } = useQuery({
    queryKey: ['payment-provider-metadata', api?.genesisHash?.toHex(), entries],
    enabled: queryEnabled,
    staleTime: 60_000,
    queryFn: async () => {
      if (!api) {
        return {} as Record<string, ProviderMetadata>;
      }

      const results = await Promise.all(
        entries.map(async (entry) => {
          return await fetchProviderMetadata(api, entry);
        }),
      );

      return results.reduce<Record<string, ProviderMetadata>>(
        (acc, metadata) => {
          const existing = acc[metadata.address];
          if (!existing) {
            acc[metadata.address] = metadata;
            return acc;
          }

          const existingPriority = PROVIDER_STATUS_PRIORITY.indexOf(
            existing.status,
          );
          const incomingPriority = PROVIDER_STATUS_PRIORITY.indexOf(
            metadata.status,
          );

          if (incomingPriority >= 0 && incomingPriority < existingPriority) {
            acc[metadata.address] = metadata;
          }

          return acc;
        },
        {},
      );
    },
  });

  return {
    providers: data ?? {},
    isLoading: queryEnabled ? isLoading : false,
  };
}
