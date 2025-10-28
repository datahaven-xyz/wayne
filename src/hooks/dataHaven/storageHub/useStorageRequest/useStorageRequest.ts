import type { FileWithPath } from '@mantine/dropzone';
import { ReplicationLevel } from '@storagehub-sdk/core';
import { useMutation } from '@tanstack/react-query';
import type { Address } from 'viem';
import { useWaitForTxAndConfirm } from '@/hooks/chain/EVM/useWaitForTxAndConfirm';
import { useStorageRequestQuery } from '@/hooks/chain/substrate/useStorageRequestQuery';
import { usePeerIDs } from '@/hooks/dataHaven/msp/usePeerIDs';
import { useFileKey } from '@/hooks/dataHaven/storageHub/useFileKey';
import { useFileManager } from '@/hooks/dataHaven/storageHub/useFileManager';
import { useStorageHubClient } from '@/hooks/dataHaven/storageHub/useStorageHubClient';
import { useChainConfig } from '@/hooks/useChainConfig';
import { storageHubService } from '@/services/storageHubService';

type Props = {
  fileLocation: string;
  bucketId: Address;
  file: FileWithPath | undefined;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useStorageRequest({
  onSuccess,
  onError,
  fileLocation,
  bucketId,
  file,
}: Props) {
  const client = useStorageHubClient();
  const chain = useChainConfig();
  const { peerIDs } = usePeerIDs();

  const {
    fingerprint,
    fileSize,
    isError: isFileManagerError,
    error: fileManagerError,
  } = useFileManager({
    file,
  });

  const isDisabled = !client || !fingerprint || !fileLocation || !bucketId;

  const { fileKey } = useFileKey({
    file,
    bucketId,
    fileLocation,
  });

  // FIXME: add somehow logic to check if the storage request already exists

  const test = useStorageRequestQuery(fileKey);

  const {
    data: hash,
    mutate,
    isPending,
    error,
    isSuccess,
    isError,
  } = useMutation({
    mutationFn: async () => {
      return await storageHubService.issueStorageRequest({
        client: client!,
        mspId: chain.mspId,
        bucketId,
        fileLocation,
        fingerprint: fingerprint!.toHex(),
        fileSize,
        peerIds: peerIDs!,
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
      onError?.(new Error(message));
    },
  });

  const isStorageError =
    Boolean(isFileManagerError) ||
    Boolean(isError) ||
    Boolean(isWaitForTxAndConfirmError);
  const storageError = fileManagerError || error || waitForTxAndConfirmError;

  return {
    // exists,
    // storageRequest,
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
