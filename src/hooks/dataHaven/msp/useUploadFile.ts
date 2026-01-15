import type { FileWithPath } from '@mantine/dropzone';
import { useMutation } from '@tanstack/react-query';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useFileListInvalidate } from '@/hooks/dataHaven/msp/useFileList';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import { useFileManager } from '@/hooks/dataHaven/storageHub/useFileManager';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { mspService } from '@/services/mspService';
import { useIsTokenValid } from '@/state/tokens';
import { useRemoveVirtualFolder } from '@/state/virtualFolders/virtualFolders.hooks';
import { createBucketIdH256, createOwner } from '@/utils/polkadotTypes';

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
  const invalidateFileList = useFileListInvalidate();
  const client = useMspClient();
  const { address } = useWallet();
  const {
    fileManager, //isLoading: isFileManagerLoading
  } = useFileManager({
    file,
  });
  const owner = address ? createOwner(address) : undefined;
  const bucketIdH256 = bucketId ? createBucketIdH256(bucketId) : undefined;
  const isMspAuthValid = useIsTokenValid();
  const isDisabled =
    !client || !address || !fileManager || !owner || !bucketIdH256;

  const cleanVirtualFolder = useRemoveVirtualFolder(bucketId, fileLocation);

  const { mutate, data, isPending, isSuccess, isError, error, ...rest } =
    useMutation({
      retry: 5,
      retryDelay: 5000,
      mutationFn: async () => {
        if (!client) throw new Error('MSP client not ready');
        if (!isMspAuthValid) throw new Error('MSP authentication is not valid');
        if (!address) throw new Error('Address not ready');
        if (!fileManager) throw new Error('File manager not ready');
        if (!owner) throw new Error('Owner not ready');
        if (!bucketIdH256) throw new Error('Bucket id not ready');

        const fileKey = await fileManager.computeFileKey(
          owner,
          bucketIdH256,
          fileLocation,
        );

        return mspService.uploadFile({
          client: client!,
          bucketId,
          fileKey: fileKey!,
          fileManager: fileManager!,
          address: address!,
          fileLocation,
        });
      },
      onSuccess: (_data) => {
        successNotification({
          action: MSP_ACTIONS.fileUpload,
          message: 'File uploaded successfully',
        });
        cleanVirtualFolder();
        onSuccess?.();
        invalidateFileList();
      },
      onError: (error) => {
        errorNotification({
          action: MSP_ACTIONS.fileUpload,
          message: error.message,
        });
        onError?.(error);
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
    ...rest,
  };
}
