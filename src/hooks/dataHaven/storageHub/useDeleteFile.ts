import { useMutation } from '@tanstack/react-query';
import { useWaitForTxAndConfirm } from '@/hooks/chain/EVM/useWaitForTxAndConfirm';
import { useFileInfo } from '@/hooks/dataHaven/msp/useDhSdk';
import { useFileListInvalidateInterval } from '@/hooks/dataHaven/msp/useFileList';
import { useStorageHubClient } from '@/hooks/dataHaven/storageHub/useStorageHubClient';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import type { DappFile } from '@/services/mspService/types';
import { storageHubService } from '@/services/storageHubService';
import type { HexString } from '@/types/hex';

type Props = {
  bucketId: HexString;
  file: DappFile;
  enabled: boolean;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  onCalled?: () => void;
};

export function useDeleteFile({
  onCalled,
  onSuccess,
  onError,
  bucketId,
  file,
  enabled,
}: Props) {
  const client = useStorageHubClient();
  const { errorNotification } = useMspNotifications();
  const {
    data: fileInfo,
    isError: isErrorFileInfo,
    error: errorFileInfo,
  } = useFileInfo({ bucketId, fileKey: file.fileKey, enabled: enabled });
  const { startInvalidationInterval } = useFileListInvalidateInterval();
  const isDisabled = !client || !bucketId || !fileInfo;

  const {
    data: hash,
    mutate,
    isPending,
    error: deleteFileError,
    isSuccess: isSuccessDeleteFile,
    isError: isDeleteFileError,
  } = useMutation({
    mutationFn: async () => {
      if (!client) throw new Error('Storage Hub client not ready');
      if (!bucketId) throw new Error('Bucket ID not found');

      return await storageHubService.deleteFile(client!, fileInfo!);
    },
    onMutate: () => {
      onCalled?.();
    },
    onError: (error) => {
      console.error('deleteFile error', error);
      errorNotification({
        action: MSP_ACTIONS.fileDelete,
        message: error.message,
      });
      onError?.(error);
    },
  });

  const {
    isSuccess: isSuccessWaitForTxAndConfirm,
    txData,
    isLoading,
    isError: isWaitForTxAndConfirmError,
    error: waitForTxAndConfirmError,
  } = useWaitForTxAndConfirm({
    hash,
    onSuccess: () => {
      onSuccess?.();
      startInvalidationInterval();
    },
    onError: (message) => {
      onError?.(new Error(message));
    },
  });

  const isError =
    isDeleteFileError || isWaitForTxAndConfirmError || isErrorFileInfo;
  const error = deleteFileError || waitForTxAndConfirmError || errorFileInfo;

  return {
    hash,
    deleteFile: mutate,
    isLoading: isPending || isLoading,
    error,
    isError,
    isSuccess: isSuccessWaitForTxAndConfirm && isSuccessDeleteFile,
    isDisabled,
    txData,
  };
}
