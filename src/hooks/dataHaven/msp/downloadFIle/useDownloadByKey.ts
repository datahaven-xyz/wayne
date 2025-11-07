'use client';

import { useMutation } from '@tanstack/react-query';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { mspService } from '@/services/mspService';
import type { DappFile } from '@/services/mspService/types';
import { useIsMspTokenValid } from '@/state/tokens/tokens.hooks';
import { downloadFile } from '@/utils/downloadFile';

export function useDownloadByKey(file: DappFile) {
  const client = useMspClient();
  const { errorNotification } = useMspNotifications();
  const isMspAuthValid = useIsMspTokenValid();

  const { mutate, isPending, isSuccess, isError, error, ...rest } = useMutation(
    {
      mutationKey: ['downloadByKey', client?.config.baseUrl, file.fileKey],
      mutationFn: async () => {
        if (!client) throw new Error('MSP client not ready');
        if (!isMspAuthValid) throw new Error('MSP authentication is not valid');
        if (!file.fileKey) throw new Error('File key not ready');

        const result = await mspService.downloadByKey(client!, file.fileKey);

        return result;
      },
      onSuccess: (data) => {
        void downloadFile(data, file);
      },
      onError: (error) => {
        console.error('downloadByKey error', error);
        errorNotification({
          action: MSP_ACTIONS.FILE_DOWNLOAD,
          message: error.message,
        });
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
