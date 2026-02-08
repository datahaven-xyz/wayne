import type { Option } from '@polkadot/types';
import type { PalletStorageProvidersMainStorageProvider } from '@polkadot/types/lookup';
import { useQuery } from '@tanstack/react-query';
import z from 'zod';
import { useApi } from './useApi';

const MainStorageProviderMetadataSchema = z.object({
  capacity: z.number().int().min(0),
  capacityUsed: z.number().int().min(0),
  multiaddresses: z.array(z.string().regex(/^0x[a-fA-F0-9]+$/)).min(1),
  amountOfBuckets: z.number().int().min(0),
  amountOfValueProps: z.number().int().min(0),
  lastCapacityChange: z.number().int().min(0),
  ownerAccount: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
  paymentAccount: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
  signUpBlock: z.number().int().min(0),
});

const MainStorageProviderQueryResultSchema = z.object({
  exists: z.boolean(),
  storageRequest: MainStorageProviderMetadataSchema.optional(),
});

type MainStorageProviderQueryResult = z.infer<
  typeof MainStorageProviderQueryResultSchema
>;

function transform(
  result: Option<PalletStorageProvidersMainStorageProvider>,
): MainStorageProviderQueryResult | undefined {
  const isEmpty = result.isEmpty;

  if (isEmpty) {
    return {
      exists: false,
    };
  }

  const json = result.toJSON();

  const validatedData = MainStorageProviderMetadataSchema.parse(json);

  return {
    exists: true,
    storageRequest: validatedData,
  };
}

export function useMSPMetadata(providerId: string) {
  const api = useApi();

  const result = useQuery({
    queryKey: ['MSPMetadata', api, providerId],
    queryFn: async () => {
      return await api?.query.providers.mainStorageProviders(providerId);
    },
    retry: 3,
    enabled: Boolean(api),
    select: (data) =>
      transform(data as Option<PalletStorageProvidersMainStorageProvider>),
  });

  return result;
}
