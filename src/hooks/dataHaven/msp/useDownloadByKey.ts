import type { H256 } from '@polkadot/types/interfaces';
import { useMutation } from '@tanstack/react-query';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { mspService } from '@/services/mspService';

export function useDownloadByKey() {
  const client = useMspClient();

  const { mutate, isPending, isSuccess, isError, error, ...rest } = useMutation(
    {
      mutationKey: ['downloadByKey', client?.config.baseUrl],
      mutationFn: async (fileKey: H256) => {
        if (!client) throw new Error('MSP client not ready');
        if (!fileKey) throw new Error('File key not ready');

        console.log(
          '\x1b[34m████████████████████▓▓▒▒░ useDownloadByKey.ts:16 ░▒▒▓▓████████████████████\x1b[0m',
        );
        console.log('* fileKey = ');
        console.log(fileKey);
        console.log(
          '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
        );
        const result = await mspService.downloadByKey({
          client: client!,
          fileKey,
        });
        console.log(
          '\x1b[34m████████████████████▓▓▒▒░ useDownloadByKey.ts:17 ░▒▒▓▓████████████████████\x1b[0m',
        );
        console.log('* result = ');
        console.log(result);
        console.log(
          '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
        );

        return result;
      },
      onSuccess: (data) => {
        console.log('downloadByKey success', data);
      },
      onError: (error) => {
        console.error('downloadByKey error', error);
      },
    },
  );

  return {
    downloadByKey: mutate,
    isLoading: isPending,
    isError,
    error,
    isSuccess,
    ...rest,
  };
}
