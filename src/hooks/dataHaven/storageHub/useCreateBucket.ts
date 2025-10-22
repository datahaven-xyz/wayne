import { useMutation } from '@tanstack/react-query';
import { useWaitForTxAndConfirm } from '@/hooks/chain/EVM/useWaitForTxAndConfirm';
import { useMspPrepositions } from '@/hooks/chain/substrate/useMspPrepositions';
import { useStorageHubClient } from '@/hooks/dataHaven/storageHub/useStorageHubClient';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';
import { storageHubService } from '@/services/storageHubService';

interface CreateBucketParams {
  bucketName: string;
  valuePropId: string;
  isPrivate?: boolean;
}

type Props = {
  onSuccess?: () => void;
};

// ts-unused-exports:disable-next-line
export function useCreateBucket({ onSuccess }: Props) {
  const shClient = useStorageHubClient();
  const chain = useChainConfig();
  const { mspPreposition, isLoading: isMspPrepositionLoading } =
    useMspPrepositions();
  const { errorNotification } = useMspNotifications();

  const {
    data: hash,
    mutate,
    isPending,
    error,
    isSuccess,
    isError,
  } = useMutation({
    mutationFn: async ({
      bucketName,
      isPrivate = false,
    }: CreateBucketParams) => {
      if (!shClient) throw new Error('Storage Hub client not ready');

      return await storageHubService.createBucket(
        shClient,
        bucketName,
        chain.mspId,
        isPrivate,
        mspPreposition?.id as `0x${string}`,
      );
    },
    onError: (error) => {
      errorNotification({
        action: MSP_ACTIONS.CREATE_BUCKET,
        message: error.message,
      });
      console.error('Create bucket error', error);
    },
  });

  const { receipt, isLoading } = useWaitForTxAndConfirm({
    hash,
    onSuccess: onSuccess,
    onError: () => {
      console.log('Transaction failed');
    },
  });

  return {
    hash,
    createBucket: mutate,
    isLoading: isPending || isMspPrepositionLoading || isLoading,
    error,
    isSuccess: receipt.isSuccess && isSuccess,
    isError: receipt.isError || isError,
    receipt,
  };
}
