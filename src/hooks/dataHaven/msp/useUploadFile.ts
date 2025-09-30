import type { FileWithPath } from '@mantine/dropzone';
import { useMutation } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { useFileKey } from '@/hooks/dataHaven/storageHub/useFileKey';
import { useFileManager } from '@/hooks/dataHaven/storageHub/useFileManager';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { mspService } from '@/services/mspService';

export function useUploadFile({
  file,
  bucketId,
  fileLocation,
  onSuccess,
  onError,
}: {
  file: FileWithPath | undefined;
  bucketId: string;
  fileLocation: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}) {
  const { successNotification, errorNotification } = useMspNotifications();
  const client = useMspClient();
  const { address } = useWallet();
  const { fileManager } = useFileManager({ file });
  const { fileKey } = useFileKey({ file, bucketId, fileLocation });
  const isDisabled = !client || !address || !fileManager || !fileKey;

  const { mutate, data, isPending, isSuccess, isError, error, ...rest } =
    useMutation({
      mutationFn: async () => {
        if (!client) throw new Error('MSP client not ready');
        if (!address) throw new Error('Address not ready');
        if (!fileManager) throw new Error('File manager not ready');
        if (!fileKey) throw new Error('File key not ready');

        return mspService.uploadFile({
          client: client!,
          bucketId,
          fileKey,
          fileManager: fileManager!,
          address: address!,
          fileLocation,
        });
      },
    });

  useEffect(() => {
    if (isSuccess) {
      successNotification({
        action: MSP_ACTIONS.UPLOAD_FILE,
        message: 'File uploaded successfully',
      });
      onSuccess?.();
    }
  }, [isSuccess, successNotification, onSuccess]);

  useEffect(() => {
    if (isError) {
      errorNotification({
        action: MSP_ACTIONS.UPLOAD_FILE,
        message: error.message,
      });
      onError?.(error);
    }
  }, [onError, isError, error, errorNotification]);

  return {
    data,
    uploadFile: mutate,
    isLoading: isPending,
    isError,
    error,
    isSuccess,
    isDisabled,
    ...rest,
  };
}
