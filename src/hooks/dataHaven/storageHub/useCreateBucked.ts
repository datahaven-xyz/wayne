import { useMutation } from '@tanstack/react-query';
import { useWaitForTransactionReceipt } from 'wagmi';
import { useMspPrepositions } from '@/hooks/chain/substrate/useMspPrepositions';
import { useStorageHubClient } from '@/hooks/dataHaven/storageHub/useStorageHubClient';
import { useChainConfig } from '@/hooks/useChainConfig';
import { storageHubService } from '@/services/storageHubService';

interface CreateBucketParams {
  bucketName: string;
  valuePropId: string;
  isPrivate?: boolean;
}

// ts-unused-exports:disable-next-line
export function useCreateBucket() {
  const client = useStorageHubClient();
  const chain = useChainConfig();
  const { mspPreposition, isLoading } = useMspPrepositions();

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

  const receipt = useWaitForTransactionReceipt({
    hash: hash,
    chainId: chain.id,
  });

  return {
    hash,
    createBucket: mutate,
    isLoading: isPending || isLoading, // receipt.isPending is always true
    error,
    isSuccess: receipt.isSuccess || isSuccess,
    isError: receipt.isError || isError,
    receipt,
  };
}
