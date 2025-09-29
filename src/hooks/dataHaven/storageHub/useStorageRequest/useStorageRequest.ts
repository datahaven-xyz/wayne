import type { FileWithPath } from '@mantine/dropzone';
import { ReplicationLevel } from '@storagehub-sdk/core';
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
  pathToUpload,
  bucketId,
  fileWithPath,
}: Props) {
  const client = useStorageHubClient();
  const chain = useChainConfig();
  const {
    fingerprint,
    fileSize,
    name,
    isError: isFileManagerError,
    error: fileManagerError,
  } = useFileManager({
    file: fileWithPath,
  });

  // 126.151 bytes (127 KB on disk)
  // const finalPathToUpload = pathToUpload ?? name;
  const finalPathToUpload = '/test/mooonbeam-logo-full.png';
  const isDisabled = !client || !fingerprint || !finalPathToUpload || !bucketId;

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
      if (!fingerprint) throw new Error('Fingerprint not found');
      if (!finalPathToUpload) throw new Error('Path to upload not found');

      return await storageHubService.issueStorageRequest({
        client,
        mspId: chain.mspId,
        bucketId,
        fileLocation: finalPathToUpload,
        fingerprint: fingerprint.toHex(),
        fileSize,
        peerIds: chain.peerIds,
        replicationLevel: ReplicationLevel.Basic,
        replicas: 0, // Used only when ReplicationLevel = Custom
      });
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
      console.log('Transaction failed', message);
    },
  });

  const isStorageError =
    isFileManagerError || isError || isWaitForTxAndConfirmError;
  const storageError = fileManagerError || error || waitForTxAndConfirmError;

  return {
    hash,
    createStorageRequest: mutate,
    isLoading: isPending || isLoading,
    error: storageError,
    isError: isStorageError,
    isSuccess: receipt.isSuccess && isSuccess,
    isDisabled,
    receipt,
  };
}
