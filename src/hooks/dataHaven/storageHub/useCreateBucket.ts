import { useMutation } from '@tanstack/react-query';
import { useGasEstimate } from '@/hooks/chain/EVM/useGasEstimate';
import { useWaitForTxAndConfirm } from '@/hooks/chain/EVM/useWaitForTxAndConfirm';
import { useValuePropositions } from '@/hooks/dataHaven/msp/useDhSdk';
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

export function useCreateBucket({ onSuccess }: Props) {
  const shClient = useStorageHubClient();
  const chain = useChainConfig();
  const { data: valuePropositions, isLoading: isValuePropositionsLoading } =
    useValuePropositions();
  const { errorNotification } = useMspNotifications();
  const {
    gas,
    maxFeePerGas,
    maxPriorityFeePerGas,
    isLoading: isGasLoading,
  } = useGasEstimate();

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
        valuePropositions?.[0]?.id as `0x${string}`,
        { gas, maxFeePerGas, maxPriorityFeePerGas },
      );
    },
    onError: (error) => {
      errorNotification({
        action: MSP_ACTIONS.createBucket,
        message: error.message,
      });
      console.error('❌ Create bucket error', error);
    },
  });

  const {
    isSuccess: isWaitForTxAndConfirmSuccess,
    isLoading: isWaitForTxAndConfirmLoading,
    isError: isWaitForTxAndConfirmError,
  } = useWaitForTxAndConfirm({
    hash,
    onSuccess: onSuccess,
    onError: () => {
      errorNotification({
        action: MSP_ACTIONS.createBucket,
        message: 'Transaction failed',
      });
      console.error('❌ Bucket creation transaction failed', error);
    },
  });

  return {
    hash,
    createBucket: mutate,
    isLoading:
      isPending ||
      isValuePropositionsLoading ||
      isWaitForTxAndConfirmLoading ||
      isGasLoading,
    error,
    isSuccess: isWaitForTxAndConfirmSuccess && isSuccess,
    isError: isWaitForTxAndConfirmError || isError,
  };
}
