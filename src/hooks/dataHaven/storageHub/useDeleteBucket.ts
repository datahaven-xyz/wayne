import { useMutation } from '@tanstack/react-query';
import { useWaitForTxAndConfirm } from '@/hooks/chain/EVM/useWaitForTxAndConfirm';
import { useStorageHubClient } from '@/hooks/dataHaven/storageHub/useStorageHubClient';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { storageHubService } from '@/services/storageHubService';

type Props = {
  bucketId: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  onCalled?: () => void;
};

// !commenting out for now to make Social Login work
// ts-unused-exports:disable-next-line
export function useDeleteBucket({
  onSuccess,
  onError,
  bucketId,
  onCalled,
}: Props) {
  const client = useStorageHubClient();
  const isDisabled = !client || !bucketId;
  const { errorNotification } = useMspNotifications();

  const {
    data: hash,
    mutate,
    isPending,
    error: deleteBucketError,
    isSuccess,
    isError: isDeleteBucketError,
  } = useMutation({
    mutationFn: async () => {
      if (!client) throw new Error('Storage Hub client not ready');
      if (!bucketId) throw new Error('Bucket ID not found');

      return await storageHubService.deleteBucket(client!, bucketId);
    },
    onMutate: () => {
      onCalled?.();
    },
    onError: (error) => {
      errorNotification({
        action: MSP_ACTIONS.deleteBucket,
        message: error.message,
      });
      onError?.(error);
    },
  });

  const {
    isSuccess: isWaitForTxAndConfirmSuccess,
    isLoading,
    isError: isWaitForTxAndConfirmError,
    error: waitForTxAndConfirmError,
    txData,
  } = useWaitForTxAndConfirm({
    hash,
    onSuccess: onSuccess,
    onError: (message) => {
      onError?.(new Error(message));
    },
  });

  const isError = isDeleteBucketError || isWaitForTxAndConfirmError;
  const error = deleteBucketError || waitForTxAndConfirmError;

  return {
    hash,
    deleteBucket: mutate,
    isLoading: isPending || isLoading,
    error,
    isError,
    isSuccess: isWaitForTxAndConfirmSuccess && isSuccess,
    isDisabled,
    txData,
  };
}
