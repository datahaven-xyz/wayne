import type { Option } from '@polkadot/types';
import type { H256 } from '@polkadot/types/interfaces';
import type { PalletFileSystemStorageRequestMetadata } from '@polkadot/types/lookup';
import { useApi } from '@/hooks/chain/substrate/useApi';
import { useApiCall } from '@/hooks/chain/substrate/useApiCall';

type StorageRequestQueryResult =
  | {
      exists: boolean;
      storageRequest: PalletFileSystemStorageRequestMetadata;
    }
  | undefined;

export function useStorageRequestQuery(
  fileKey: H256 | undefined,
): StorageRequestQueryResult {
  const api = useApi();

  const storageRequest = useApiCall(
    api?.query.fileSystem.storageRequests,
    [fileKey],
    transform,
  );

  return storageRequest;
}

function transform(
  storageRequest: Option<PalletFileSystemStorageRequestMetadata>,
) {
  return {
    exists: storageRequest.isSome,
    storageRequest: storageRequest.unwrap(),
  };
}
