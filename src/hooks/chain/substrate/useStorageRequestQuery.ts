import type { H256 } from '@polkadot/types/interfaces';
import type { PalletFileSystemStorageRequestMetadata } from '@polkadot/types/lookup';
import { type UseQueryResult, useQuery } from '@tanstack/react-query';
import z from 'zod';
import { useApi } from '@/hooks/chain/substrate/useApi';

const StorageRequestMetadataSchema = z.object({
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

const StorageRequestQueryResultSchema = z.object({
  exists: z.boolean(),
  storageRequest: StorageRequestMetadataSchema.optional(),
});

type StorageRequestQueryResult = z.infer<
  typeof StorageRequestQueryResultSchema
>;

function transform(
  result: PalletFileSystemStorageRequestMetadata,
): StorageRequestQueryResult | undefined {
  const isEmpty = result.isEmpty;

  if (isEmpty) {
    return {
      exists: false,
    };
  }

  const json = result.toJSON();
  const validatedData = StorageRequestMetadataSchema.parse(json);

  return {
    exists: true,
    storageRequest: validatedData,
  };
}

export function useStorageRequestQuery(
  fileKey: H256 | undefined,
): UseQueryResult<StorageRequestQueryResult | undefined, Error> {
  const api = useApi();

  const result = useQuery({
    queryKey: ['storage-request', api, fileKey?.toHex()],
    queryFn: async () => {
      return await api?.query.fileSystem.storageRequests(fileKey);
    },
    retry: 3,
    enabled: Boolean(api) && Boolean(fileKey),
    select: (data) => transform(data as PalletFileSystemStorageRequestMetadata),
  });

  return result;
}
