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
  const valueProps = useMspPrepositions();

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
      valuePropId,
      isPrivate = false,
    }: CreateBucketParams) => {
      if (!client) throw new Error('MSP client not ready');

      return await storageHubService.createBucket(
        client,
        bucketName,
        chain.mspId,
        isPrivate,
        valuePropId as `0x${string}`,
      );
    },
  });

  const receipt = useWaitForTransactionReceipt({
    hash: hash,
    chainId: chain.id,
  });

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useCreateBucked.ts:48 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* isPending = ');
  console.log(isPending);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useCreateBucked.ts:48 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* receipt = ');
  console.log(receipt);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  return {
    hash,
    createBucket: mutate,
    isPending: isPending, // receipt.isPending is always true
    error,
    isSuccess: receipt.isSuccess || isSuccess,
    isError: receipt.isError || isError,
    receipt,
  };
}
