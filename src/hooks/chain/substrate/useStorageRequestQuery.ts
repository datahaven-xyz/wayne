import type { H256 } from '@polkadot/types/interfaces';
import { useQuery } from '@tanstack/react-query';
import { useApi } from '@/hooks/chain/substrate/useApi';

// {
//   "requestedAt": 472006,
//   "expiresAt": 475966,
//   "owner": "0x9961B429c04B7620462cc22A9AF854680311D2cC",
//   "bucketId": "0xd83442a6fe9a3f67ee003fc51e33344b8467295ff7673f22d5c829311f90d377",
//   "location": "0x746573742f6f726968696d652d626c656163682e676966",
//   "fingerprint": "0xafc8b898a43fd36f19a281a8da58a1767bbe67e15cefd6ce93a08b4da72cdd4f",
//   "size": 1686951,
//   "msp": [
//       "0x0000000000000000000000000000000000000000000000000000000000000001",
//       false
//   ],
//   "userPeerIds": [
//       "0x313244334b6f6f57504c695756667653395a7a425a6b503861454c6f58314d515233466d4b686168356e7a574471323463357a67",
//       "0x313244334b6f6f57504c695756667653395a7a425a6b503861454c6f58314d515233466d4b686168356e7a574471323463357a67",
//       "0x313244334b6f6f57504c695756667653395a7a425a6b503861454c6f58314d515233466d4b686168356e7a574471323463357a67"
//   ],
//   "bspsRequired": 1,
//   "bspsConfirmed": 0,
//   "bspsVolunteered": 0,
//   "depositPaid": "0x00000000000000000de0bb4d2fa97be1"
// }
export function useStorageRequestQuery(fileKey: H256 | undefined) {
  const api = useApi();

  const { data } = useQuery({
    queryKey: ['storage-request', api, fileKey?.toHex()],
    queryFn: async () => {
      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ useStorageRequestQuery.ts:32 ░▒▒▓▓████████████████████\x1b[0m',
      );
      // const data = await api?.call.fileSystem.storageRequests(fileKey?.toHex());
      const result = await api?.query.fileSystem.storageRequests(fileKey);

      const isSome = result?.isSome;

      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ useStorageRequestQuery.ts:48 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* isSome = ');
      console.log(isSome);
      console.log(
        '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
      );

      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ useStorageRequestQuery.ts:57 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* result.toJSON() = ');
      console.log(result?.toJSON());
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
