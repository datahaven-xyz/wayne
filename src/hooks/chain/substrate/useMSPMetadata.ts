import type { Option } from '@polkadot/types';
import type { PalletStorageProvidersMainStorageProvider } from '@polkadot/types/lookup';
import { useQuery } from '@tanstack/react-query';
import z from 'zod';
import { useApi } from './useApi';

const MSPMetadataSchema = z.object({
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

type MSPMetadata = z.infer<typeof MSPMetadataSchema>;

function transform(
  result: Option<PalletStorageProvidersMainStorageProvider>,
): MSPMetadata | undefined {
  if (result.isEmpty) {
    return undefined;
  }

  const json = result.toJSON();
  return MSPMetadataSchema.parse(json);
}

export function useMSPMetadata(providerId: string) {
  const api = useApi();

  return useQuery({
    queryKey: ['MSPMetadata', api, providerId],
    queryFn: async () => {
      return await api?.query.providers.mainStorageProviders(providerId);
    },
    retry: 3,
    enabled: Boolean(api),
    select: (data) =>
      transform(data as Option<PalletStorageProvidersMainStorageProvider>),
  });
}
