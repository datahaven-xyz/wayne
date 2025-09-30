import type { H256 } from '@polkadot/types/interfaces';
import { useQuery } from '@tanstack/react-query';
import { useApi } from '@/hooks/chain/substrate/useApi';

// type StorageRequestQueryResult =
//   | {
//       exists: boolean;
//       storageRequest: PalletFileSystemStorageRequestMetadata;
//     }
//   | undefined;

// FIXME: this doesn't work
// ts-unused-exports:disable-next-line
export function useStorageRequestQuery(fileKey: H256 | undefined) {
  const api = useApi();

  //   console.log(
  //     '\x1b[34m████████████████████▓▓▒▒░ useStorageRequestQuery.ts:19 ░▒▒▓▓████████████████████\x1b[0m',
  //   );

  //   const storageRequest = useApiCall(
  //     api?.query.fileSystem.storageRequests,
  //     [fileKey],
  //     transform,
  //   );

  const { data } = useQuery({
    queryKey: ['storage-request', api, fileKey?.toHex()],
    queryFn: async () => {
      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ useStorageRequestQuery.ts:32 ░▒▒▓▓████████████████████\x1b[0m',
      );
      const data = await api?.call.fileSystem.storageRequests(fileKey?.toHex());

      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ useStorageRequestQuery.ts:37 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* data = ');
      console.log(data);
      console.log(
        '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
      );
      //   return transform(data);
    },
    retry: 3,
    enabled: Boolean(api) && Boolean(fileKey),
  });

  return data;
}

// function transform(
//   storageRequest: Option<PalletFileSystemStorageRequestMetadata>,
// ) {
//   return {
//     exists: storageRequest.isSome,
//     storageRequest: storageRequest.unwrap(),
//   };
// }
