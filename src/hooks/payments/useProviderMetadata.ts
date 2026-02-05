'use client';

import type { ApiPromise } from '@polkadot/api';
import type { Option } from '@polkadot/types';
import type { Codec } from '@polkadot/types/types';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useApi } from '@/hooks/chain/substrate/useApi';
import type { DappPaymentStream } from '@/services/mspService/types';
import { ellipsis } from '@/utils/address';
import { formatFileSize } from '@/utils/fileSize/fileSize';
import { decodeMultiaddress } from '@/utils/multiaddress';
import { calculateBigIntPercentage, toSafeNumber } from '@/utils/number';
import { unwrapOption } from '@/utils/polkadot';
import {
  PROVIDER_STATUS_PRIORITY,
  type ProviderStatus,
} from '@/utils/provider';

type ProviderRole = DappPaymentStream['providerType'];

export interface ProviderMetadata {
  address: string;
  role: ProviderRole;
  providerId?: string;
  displayName: string;
  status: ProviderStatus;
  endpoint?: string;
  multiaddresses: string[];
  rawCapacity?: string;
  rawCapacityUsed?: string;
  capacityLabel?: string;
  capacityUsedLabel?: string;
  capacityUsedPercent?: number;
  ownerAccount?: string;
  paymentAccount?: string;
  reputationWeight?: number;
  signUpBlock?: number;
}

interface ProviderEntry {
  address: string;
  role: ProviderRole;
}

const buildMetadata = (params: {
  providerStruct?: Codec;
  address: string;
  role: ProviderRole;
  status?: ProviderStatus;
}): ProviderMetadata => {
  const { providerStruct, address, role, status: providedStatus } = params;

  // biome-ignore lint/suspicious/noExplicitAny: chain data structures vary
  const struct = providerStruct as any;
  const multiaddresses: string[] = Array.isArray(struct?.multiaddresses)
    ? struct.multiaddresses.map((multiaddress: Codec) =>
        decodeMultiaddress(multiaddress),
      )
    : [];

  const endpoint = multiaddresses.find((item) => Boolean(item));
  const providerFound = Boolean(struct);
  const status: ProviderStatus =
    providedStatus ?? (providerFound ? 'active' : 'unknown');
  const capacityValue = struct?.capacity?.toString?.();
  const capacityUsedValue = struct?.capacityUsed?.toString?.();
  const capacityLabel = (() => {
    const safeNumber = toSafeNumber(capacityValue);
    return typeof safeNumber === 'number'
      ? formatFileSize(safeNumber)
      : undefined;
  })();
  const capacityUsedLabel = (() => {
    const safeNumber = toSafeNumber(capacityUsedValue);
    return typeof safeNumber === 'number'
      ? formatFileSize(safeNumber)
      : undefined;
  })();
  const capacityUsedPercent = calculateBigIntPercentage(
    capacityUsedValue,
    capacityValue,
  );
  const reputationWeight = toSafeNumber(struct?.reputationWeight?.toString?.());
  const signUpBlock = toSafeNumber(struct?.signUpBlock?.toString?.());

  return {
    address,
    role,
    displayName: endpoint || ellipsis(address, 6, 4),
    status,
    endpoint,
    multiaddresses,
    rawCapacity: capacityValue,
    rawCapacityUsed: capacityUsedValue,
    capacityLabel,
    capacityUsedLabel,
    capacityUsedPercent,
    ownerAccount: struct?.ownerAccount?.toString?.(),
    paymentAccount: struct?.paymentAccount?.toString?.(),
    reputationWeight,
    signUpBlock,
  } satisfies ProviderMetadata;
};

const fetchProviderStatus = async (
  api: ApiPromise,
  address: string,
  role: ProviderRole,
): Promise<ProviderStatus> => {
  try {
    const providerId =
      role === 'msp'
        ? { MainStorageProvider: address }
        : { BackupStorageProvider: address };

    const [insolventResult, awaitingTopUpResult] = await Promise.all([
      api.query.providers.insolventProviders(providerId),
      api.query.providers.awaitingTopUpFromProviders(providerId),
    ]);

    if ((insolventResult as Option<Codec>).isSome) {
      return 'insolvent';
    }

    if ((awaitingTopUpResult as Option<Codec>).isSome) {
      return 'awaitingTopUp';
    }

    return 'active';
  } catch (error) {
    console.warn('Failed to fetch provider status', error);
    return 'unknown';
  }
};

const fetchProviderMetadata = async (
  api: ApiPromise,
  entry: ProviderEntry,
): Promise<ProviderMetadata> => {
  const { address, role } = entry;
  try {
    const [providerStructOption, status] = await Promise.all([
      role === 'msp'
        ? api.query.providers.mainStorageProviders(address)
        : api.query.providers.backupStorageProviders(address),
      fetchProviderStatus(api, address, role),
    ]);

    const providerStruct = unwrapOption(providerStructOption as Option<Codec>);

    return buildMetadata({
      providerStruct,
      address,
      role,
      status,
    });
  } catch (error) {
    console.warn('Failed to fetch provider metadata', error);
    return {
      address,
      role,
      status: 'unknown',
      displayName: ellipsis(address, 6, 4),
      multiaddresses: [],
    } satisfies ProviderMetadata;
  }
};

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
