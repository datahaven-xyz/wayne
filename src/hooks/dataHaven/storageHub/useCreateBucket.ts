import { useMutation } from '@tanstack/react-query';
import { useWaitForTxAndConfirm } from '@/hooks/chain/EVM/useWaitForTxAndConfirm';
import { useMspPrepositions } from '@/hooks/chain/substrate/useMspPrepositions';
import { useStorageHubClient } from '@/hooks/dataHaven/storageHub/useStorageHubClient';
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
  const client = useStorageHubClient();
  const chain = useChainConfig();
  const { mspPreposition, isLoading: isMspPrepositionLoading } =
    useMspPrepositions();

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
      if (!client) throw new Error('MSP client not ready');

      return await storageHubService.createBucket(
        client,
        bucketName,
        chain.mspId,
        isPrivate,
        mspPreposition?.id as `0x${string}`,
      );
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
