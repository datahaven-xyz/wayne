'use client';

import type { H256 } from '@polkadot/types/interfaces';
import type { FileEntry } from '@storagehub-sdk/msp-client';
import { useMutation } from '@tanstack/react-query';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { mspService } from '@/services/mspService';

export function useDownloadByKey(file: FileEntry) {
  const client = useMspClient();

  const { mutate, isPending, isSuccess, isError, error, ...rest } = useMutation(
    {
      mutationKey: ['downloadByKey', client?.config.baseUrl, file.fileKey],
      mutationFn: async (fileKey: H256) => {
        if (!client) throw new Error('MSP client not ready');
        if (!fileKey) throw new Error('File key not ready');

        const result = await mspService.downloadByKey({
          client: client!,
          fileKey,
        });

        return result;
      },
      onSuccess: async (data) => {
        try {
          const blob = await new Response(data.stream).blob();
          const typedBlob = data.contentType
            ? blob.slice(0, blob.size, data.contentType)
            : blob;
          const url = URL.createObjectURL(typedBlob);

          const a = document.createElement('a');
          a.href = url;
          a.download = file.name;
          document.body.appendChild(a);
          a.click();
          a.remove();

          URL.revokeObjectURL(url);
          console.log('downloadByKey success');
        } catch (e) {
          console.error('Failed to download file in browser', e);
        }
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
