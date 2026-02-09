'use client';

import type { Option, StorageKey } from '@polkadot/types';
import type { H256 } from '@polkadot/types/interfaces';
import type { PalletStorageProvidersBackupStorageProvider } from '@polkadot/types/lookup';
import { useQuery } from '@tanstack/react-query';
import { useApi } from '@/hooks/chain/substrate/useApi';
import { type BSPMetadata, BSPMetadataSchema } from './useBSPMetadata';

// Maximum blocks since last capacity change to consider a BSP healthy
// ~7 days at 6 second block time (7 * 24 * 60 * 60 / 6 = 100800)
const MAX_BLOCKS_SINCE_LAST_CAPACITY_CHANGE = 100800;

type BSPEntry = [
  StorageKey<[H256]>,
  Option<PalletStorageProvidersBackupStorageProvider>,
];

function parseBSPMetadata(entry: BSPEntry): BSPMetadata | undefined {
  const [, bspOption] = entry;
  if (!bspOption || bspOption.isEmpty) {
    return undefined;
  }

  const parsed = BSPMetadataSchema.safeParse(bspOption.toJSON());
  if (!parsed.success) {
    return undefined;
  }

  return parsed.data;
}

function isHealthyBSP(metadata: BSPMetadata, currentBlock: number): boolean {
  // Capacity must be greater than 0
  if (metadata.capacity <= 0) {
    return false;
  }

  // Capacity must be greater than capacity used (has available space)
  if (metadata.capacity <= metadata.capacityUsed) {
    return false;
  }

  // Last capacity change must not be too far from current block
  const blocksSinceLastChange = currentBlock - metadata.lastCapacityChange;
  if (blocksSinceLastChange > MAX_BLOCKS_SINCE_LAST_CAPACITY_CHANGE) {
    return false;
  }

  return true;
}

function countHealthyBSPs(
  entries: BSPEntry[] | undefined,
  currentBlock: number,
): number {
  if (!entries?.length) {
    return 0;
  }

  return entries.reduce((count, entry) => {
    const metadata = parseBSPMetadata(entry);
    if (metadata && isHealthyBSP(metadata, currentBlock)) {
      return count + 1;
    }
    return count;
  }, 0);
}

// ts-unused-exports:disable-next-line
export function useBSPCount() {
  const api = useApi();

  const { data: currentBlock } = useQuery({
    queryKey: ['currentBlock', api],
    queryFn: async () => {
      const header = await api?.rpc.chain.getHeader();
      return header?.number.toNumber() ?? 0;
    },
    retry: 3,
    enabled: Boolean(api),
    refetchInterval: 6000, // Refetch every ~1 block
  });

  return useQuery({
    queryKey: ['BSPCount', api, currentBlock],
    queryFn: async () => {
      return await api?.query.providers.backupStorageProviders.entries();
    },
    retry: 3,
    enabled: Boolean(api) && currentBlock !== undefined,
    select: (data) => countHealthyBSPs(data, currentBlock ?? 0),
  });
}
