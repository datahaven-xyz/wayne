import type { FileWithPath } from '@mantine/dropzone';
import { useMutation } from '@tanstack/react-query';
import type { Address } from 'viem';
import { useWaitForTxAndConfirm } from '@/hooks/chain/EVM/useWaitForTxAndConfirm';
import { useFileManager } from '@/hooks/dataHaven/storageHub/useFileManager';
import { useStorageHubClient } from '@/hooks/dataHaven/storageHub/useStorageHubClient';
import { useChainConfig } from '@/hooks/useChainConfig';
import { storageHubService } from '@/services/storageHubService';

type Props = {
  onSuccess?: () => void;
  pathToUpload?: string;
  bucketId: Address;
  fileWithPath: FileWithPath | undefined;
};

export function useStorageRequest({
  onSuccess,
  pathToUpload: path,
  bucketId,
  fileWithPath,
}: Props) {
  const client = useStorageHubClient();
  const chain = useChainConfig();
  const { fileManager } = useFileManager({
    file: fileWithPath,
  });

  const {
    data: hash,
    mutate,
    isPending,
    error,
    isSuccess,
    isError,
  } = useMutation({
    mutationFn: async () => {
      if (!client) throw new Error('MSP client not ready');

      return await storageHubService.issueStorageRequest({
        client,
        mspId: chain.mspId,
        bucketId,
        fileLocation: path ?? '',
        fingerprint,
        fileSize,
        peerIds,
        replicationLevel,
        replicas,
      });
    },
  });

  const receipt = useWaitForTxAndConfirm({
    hash,
    onSuccess: onSuccess,
    onError: (message) => {
      console.log('Transaction failed', message);
    },
  });

  return {
    hash,
    createStorageRequest: mutate,
    // isLoading: isPending || isLoading, // receipt.isPending is always true
    error,
    isSuccess: receipt.isSuccess && isSuccess,
    isError: receipt.isError || isError,
    receipt,
  };
}
