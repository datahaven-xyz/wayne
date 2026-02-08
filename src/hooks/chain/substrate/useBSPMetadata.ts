import type { Option } from '@polkadot/types';
import type { PalletStorageProvidersBackupStorageProvider } from '@polkadot/types/lookup';
import { useQuery } from '@tanstack/react-query';
import z from 'zod';
import { useApi } from './useApi';

const BackupStorageProviderMetadataSchema = z.object({
  capacity: z.number().int().min(0),
  capacityUsed: z.number().int().min(0),
  multiaddresses: z.array(z.string().regex(/^0x[a-fA-F0-9]+$/)).min(1),
  root: z.string().regex(/^0x[a-fA-F0-9]{64}$/),
  lastCapacityChange: z.number().int().min(0),
  ownerAccount: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
  paymentAccount: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
  reputationWeight: z.number().int().min(0),
  signUpBlock: z.number().int().min(0),
});

const BackupStorageProviderQueryResultSchema = z.object({
  exists: z.boolean(),
  storageRequest: BackupStorageProviderMetadataSchema.optional(),
});

type BackupStorageProviderQueryResult = z.infer<
  typeof BackupStorageProviderQueryResultSchema
>;

function transform(
  result: Option<PalletStorageProvidersBackupStorageProvider>,
): BackupStorageProviderQueryResult | undefined {
  const isEmpty = result.isEmpty;

  if (isEmpty) {
    return {
      exists: false,
    };
  }

  const json = result.toJSON();

  const validatedData = BackupStorageProviderMetadataSchema.parse(json);

  return {
    exists: true,
    storageRequest: validatedData,
  };
}

export function useBSPMetadata(providerId: string) {
  const api = useApi();

  const result = useQuery({
    queryKey: ['BSPMetadata', api, providerId],
    queryFn: async () => {
      return await api?.query.providers.backupStorageProviders(providerId);
    },
    retry: 3,
    enabled: Boolean(api),
    select: (data) =>
      transform(data as Option<PalletStorageProvidersBackupStorageProvider>),
  });

  return result;
}
