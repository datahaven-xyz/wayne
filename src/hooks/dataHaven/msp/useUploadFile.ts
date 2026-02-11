import type { FileWithPath } from '@mantine/dropzone';
import type { HexString } from '@polkadot/util/types';
import { useMutation } from '@tanstack/react-query';
import { useId } from 'react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useFileListInvalidate } from '@/hooks/dataHaven/msp/useFileList';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import {
  useSetUploadComplete,
  useSetUploadError,
} from '@/state/fileUploads/fileUploads.hooks';
import { useIsTokenValid } from '@/state/tokens';
import { useRemoveVirtualFolder } from '@/state/virtualFolders/virtualFolders.hooks';

const BACKGROUND_UPLOAD_THRESHOLD = 5 * 1024 * 1024; // 5 MB

interface UseUploadFileParams {
  file: FileWithPath | undefined;
  fileKey: HexString | undefined;
  bucketId: string;
  fileLocation: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function useUploadFile({
  file,
  fileKey,
  bucketId,
  fileLocation,
  onSuccess,
  onError,
}: UseUploadFileParams) {
  const { successNotification, errorNotification } = useMspNotifications();
  const invalidateFileList = useFileListInvalidate();
  const service = useMspClient();
  const { address } = useWallet();

  const isMspAuthValid = useIsTokenValid();
  const isDisabled = !service || !address || !bucketId;

  const cleanVirtualFolder = useRemoveVirtualFolder(bucketId, fileLocation);

  const uploadId = useId();
  const isBackgroundUpload = (file?.size ?? 0) > BACKGROUND_UPLOAD_THRESHOLD;

  const setComplete = useSetUploadComplete();
  const setUploadError = useSetUploadError();

  const { mutate, data, isPending, isSuccess, isError, error, ...rest } =
    useMutation({
      retry: 5,
      retryDelay: 5000,
      mutationFn: async () => {
        if (!service) throw new Error('MSP client not ready');
        if (!isMspAuthValid) throw new Error('MSP authentication is not valid');
        if (!address) throw new Error('Address not ready');
        if (!bucketId) throw new Error('Bucket id not ready');
        if (!file) throw new Error('File not ready');
        if (!fileKey) throw new Error('File key not ready');

        try {
          const result = await service.uploadFile({
            file,
            bucketId,
            fileKey,
            address,
            fileLocation,
          });

          if (isBackgroundUpload) {
            setComplete(uploadId);
            successNotification({
              action: MSP_ACTIONS.fileUpload,
              message: 'File uploaded successfully',
            });
            cleanVirtualFolder();
            invalidateFileList();
          }

          return result;
        } catch (err) {
          if (isBackgroundUpload) {
            setUploadError(
              uploadId,
              err instanceof Error ? err.message : 'Upload failed',
            );
            errorNotification({
              action: MSP_ACTIONS.fileUpload,
              message: err instanceof Error ? err.message : 'Upload failed',
            });
          }
          throw err;
        }
      },
      onSuccess: (_data) => {
        if (!isBackgroundUpload) {
          successNotification({
            action: MSP_ACTIONS.fileUpload,
            message: 'File uploaded successfully',
          });
          cleanVirtualFolder();
          onSuccess?.();
          invalidateFileList();
        }
      },
      onError: (error) => {
        if (!isBackgroundUpload) {
          errorNotification({
            action: MSP_ACTIONS.fileUpload,
            message: error.message,
          });
          onError?.(error);
        }
      },
    });

  return {
    data,
    uploadFile: mutate,
    isLoading: isPending,
    isError,
    error,
    isSuccess,
    isDisabled,
    isBackgroundUpload,
    uploadId,
    ...rest,
  };
}
