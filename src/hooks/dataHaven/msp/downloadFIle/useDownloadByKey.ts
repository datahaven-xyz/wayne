'use client';

import type { FileEntry } from '@storagehub-sdk/msp-client';
import { useMutation } from '@tanstack/react-query';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { mspService } from '@/services/mspService';
import { downloadFile } from '@/utils/downloadFile';

export function useDownloadByKey(file: FileEntry) {
  const client = useMspClient();

  const { mutate, isPending, isSuccess, isError, error, ...rest } = useMutation(
    {
      mutationKey: ['downloadByKey', client?.config.baseUrl, file.fileKey],
      mutationFn: async () => {
        if (!client) throw new Error('MSP client not ready');
        if (!file.fileKey) throw new Error('File key not ready');

        const result = await mspService.downloadByKey({
          client: client!,
          fileKey: file.fileKey,
        });

        return result;
      },
      onSuccess: async (data) => {
        downloadFile(data, file);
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
