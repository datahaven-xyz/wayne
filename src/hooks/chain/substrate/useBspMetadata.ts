import type { Option } from '@polkadot/types';
import type { PalletStorageProvidersBackupStorageProvider } from '@polkadot/types/lookup';
import { useQuery } from '@tanstack/react-query';
import {
  type BspMetadata,
  BspMetadataSchema,
} from '@/services/mspService/schemas/bspMetadata.schema';
import { useApi } from './useApi';

function transform(
  result: Option<PalletStorageProvidersBackupStorageProvider>,
): BspMetadata | undefined {
  if (result.isEmpty) {
    return undefined;
  }

  const json = result.toJSON();
  return BspMetadataSchema.parse(json);
}

export function useBspMetadata(providerId: string) {
  const api = useApi();
  const specName = api?.consts.system.version.specName.toHuman();

  return useQuery({
    queryKey: ['BspMetadata', specName, providerId],
    queryFn: async () => {
      return await api?.query.providers.backupStorageProviders(providerId);
    },
    retry: 3,
    enabled: Boolean(api),
    select: (data) =>
      transform(data as Option<PalletStorageProvidersBackupStorageProvider>),
  });
}
