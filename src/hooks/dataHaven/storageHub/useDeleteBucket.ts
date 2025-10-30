import type { FileWithPath } from '@mantine/dropzone';
import { useMutation } from '@tanstack/react-query';
import type { Address } from 'viem';
import { useWaitForTxAndConfirm } from '@/hooks/chain/EVM/useWaitForTxAndConfirm';
import { useStorageHubClient } from '@/hooks/dataHaven/storageHub/useStorageHubClient';
import { storageHubService } from '@/services/storageHubService';

type Props = {
  fileLocation: string;
  bucketId: Address;
  file: FileWithPath | undefined;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useDeleteBucket({ onSuccess, onError, bucketId }: Props) {
  const client = useStorageHubClient();
  const isDisabled = !client || !bucketId;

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
  });

  const {
    receipt,
    isLoading,
    isError: isWaitForTxAndConfirmError,
    error: waitForTxAndConfirmError,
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
    isSuccess: receipt.isSuccess && isSuccess,
    isDisabled,
    receipt,
  };
}
