'use client';

import { useMutation } from '@tanstack/react-query';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import type { DappFile } from '@/services/mspService/types';
import { downloadFile } from '@/utils/downloadFile';

export function useDownloadByKey(file: DappFile) {
  const service = useMspClient();
  const { errorNotification } = useMspNotifications();

  const { mutate, isPending, isSuccess, isError, error, ...rest } = useMutation(
    {
      mutationKey: ['downloadByKey', service?.config.baseUrl, file.fileKey],
      mutationFn: async () => {
        if (!service) throw new Error('MSP client not ready');
        if (!file.fileKey) throw new Error('File key not ready');

        const result = await service.downloadByKey(file.fileKey);

        return result;
      },
      onSuccess: (data) => {
        void downloadFile(data, file);
      },
      onError: (error) => {
        console.error('downloadByKey error', error);
        errorNotification({
          action: MSP_ACTIONS.fileDownload,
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
