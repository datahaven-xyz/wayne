import type { Option } from '@polkadot/types';
import type { PalletStorageProvidersMainStorageProvider } from '@polkadot/types/lookup';
import { useQuery } from '@tanstack/react-query';
import z from 'zod';
import { useApi } from './useApi';

const MspMetadataSchema = z.object({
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

export type MspMetadata = z.infer<typeof MspMetadataSchema>;

function transform(
  result: Option<PalletStorageProvidersMainStorageProvider>,
): MspMetadata | undefined {
  if (result.isEmpty) {
    return undefined;
  }

  const json = result.toJSON();
  return MspMetadataSchema.parse(json);
}

export function useMspMetadata(providerId: string) {
  const api = useApi();

  const specName = api?.consts.system.version.specName.toHuman();

  return useQuery({
    queryKey: ['MspMetadata', specName, providerId],
    queryFn: async () => {
      return await api?.query.providers.mainStorageProviders(providerId);
    },
    retry: 3,
    enabled: Boolean(api),
    select: (data) =>
      transform(data as Option<PalletStorageProvidersMainStorageProvider>),
  });
}
