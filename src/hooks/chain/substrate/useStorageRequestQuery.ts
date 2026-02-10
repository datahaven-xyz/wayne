import type { H256 } from '@polkadot/types/interfaces';
import type { PalletFileSystemStorageRequestMetadata } from '@polkadot/types/lookup';
import { type UseQueryResult, useQuery } from '@tanstack/react-query';
import z from 'zod';
import { useApi } from '@/hooks/chain/substrate/useApi';

const StorageRequestMetadataSchema = z.object({
  requestedAt: z.number().int().min(0),
  expiresAt: z.number().int().min(0),
  owner: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
  bucketId: z.string().regex(/^0x[a-fA-F0-9]{64}$/),
  location: z.string().regex(/^0x[a-fA-F0-9]+$/),
  fingerprint: z.string().regex(/^0x[a-fA-F0-9]{64}$/),
  size: z.number().int().min(0),
  msp: z.tuple([z.string().regex(/^0x[a-fA-F0-9]{64}$/), z.boolean()]),
  userPeerIds: z.array(z.string().regex(/^0x[a-fA-F0-9]+$/)).min(1),
  bspsRequired: z.number().int().min(0),
  bspsConfirmed: z.number().int().min(0),
  bspsVolunteered: z.number().int().min(0),
  depositPaid: z.string().regex(/^0x[a-fA-F0-9]+$/),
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
  const specName = api?.consts.system.version.specName.toHuman();

  const result = useQuery({
    queryKey: ['storage-request', specName, fileKey?.toHex()],
    queryFn: async () => {
      return await api?.query.fileSystem.storageRequests(fileKey);
    },
    retry: 3,
    enabled: Boolean(api) && Boolean(fileKey),
    select: (data) => transform(data as PalletFileSystemStorageRequestMetadata),
  });

  return result;
}
