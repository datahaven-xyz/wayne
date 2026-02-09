'use client';

import type { Option, StorageKey } from '@polkadot/types';
import type { H256 } from '@polkadot/types/interfaces';
import type { PalletStorageProvidersBackupStorageProvider } from '@polkadot/types/lookup';
import { useQuery } from '@tanstack/react-query';
import { useApi } from '@/hooks/chain/substrate/useApi';
import {
  type BspMetadata,
  BspMetadataSchema,
} from '@/services/mspService/schemas/bspMetadata.schema';

// Maximum blocks since last capacity change to consider a Bsp healthy
// ~7 days at 6 second block time (7 * 24 * 60 * 60 / 6 = 100800)
const MAX_BLOCKS_SINCE_LAST_CAPACITY_CHANGE = 100800;

type BspEntry = [
  StorageKey<[H256]>,
  Option<PalletStorageProvidersBackupStorageProvider>,
];

function parseBspMetadata(entry: BspEntry): BspMetadata | undefined {
  const [, bspOption] = entry;
  if (!bspOption || bspOption.isEmpty) {
    return undefined;
  }

  const parsed = BspMetadataSchema.safeParse(bspOption.toJSON());
  if (!parsed.success) {
    return undefined;
  }

  return parsed.data;
}

function isHealthyBsp(metadata: BspMetadata, currentBlock: number): boolean {
  if (metadata.capacity <= 0) {
    return false;
  }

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

function countHealthyBsps(
  entries: BspEntry[] | undefined,
  currentBlock: number,
): number {
  if (!entries?.length) {
    return 0;
  }

  return entries.reduce((count, entry) => {
    const metadata = parseBspMetadata(entry);
    if (metadata && isHealthyBsp(metadata, currentBlock)) {
      return count + 1;
    }
    return count;
  }, 0);
}

export function useBspCount() {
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
    queryKey: ['BspCount', api, currentBlock],
    queryFn: async () => {
      return await api?.query.providers.backupStorageProviders.entries();
    },
    retry: 3,
    enabled: Boolean(api) && currentBlock !== undefined,
    select: (data) => countHealthyBsps(data, currentBlock ?? 0),
  });
}
