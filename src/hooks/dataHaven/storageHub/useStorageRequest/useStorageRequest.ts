import type { FileWithPath } from '@mantine/dropzone';
import type { ReplicationLevel } from '@storagehub-sdk/core';
import { useMutation } from '@tanstack/react-query';
import type { Address } from 'viem';
import { useGasEstimate } from '@/hooks/chain/EVM/useGasEstimate';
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
  bucketId: string;
  file: FileWithPath | undefined;
  replicas?: number;
  replicationLevel: ReplicationLevel;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useStorageRequest({
  onSuccess,
  onError,
  fileLocation,
  bucketId,
  file,
  replicas,
  replicationLevel,
}: Props) {
  const client = useStorageHubClient();
  const chain = useChainConfig();
  const { peerIDs } = usePeerIDs();
  const {
    gas,
    maxFeePerGas,
    maxPriorityFeePerGas,
    isLoading: isGasLoading,
  } = useGasEstimate();

  const {
    fingerprint,
    fileSize,
    isError: isFileManagerError,
    error: fileManagerError,
  } = useFileManager({
    file,
  });
  const fingerprintHex = fingerprint?.toHex();
  const isDisabled = !client || !fingerprintHex || !fileLocation || !bucketId;

  const { fileKey } = useFileKey({
    file,
    bucketId,
    fileLocation,
  });

  const { data: storageRequestResult } = useStorageRequestQuery(fileKey);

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
        fingerprint: fingerprintHex as Address,
        fileSize,
        peerIds: peerIDs!,
        replicas,
        replicationLevel,
        gasOverrides: { gas, maxFeePerGas, maxPriorityFeePerGas },
      });
    },
  });

  const {
    isSuccess: isSuccessWaitForTxAndConfirm,
    txData,
    isLoading,
    isError: isWaitForTxAndConfirmError,
    error: waitForTxAndConfirmError,
  } = useWaitForTxAndConfirm({
    hash,
    title: 'Storage Request Submitted',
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
    exists: storageRequestResult?.exists,
    hash,
    createStorageRequest: mutate,
    isLoading: isPending || isLoading || isGasLoading,
    error: storageError,
    isError: isStorageError,
    isSuccess: isSuccessWaitForTxAndConfirm && isSuccess,
    isDisabled,
    txData,
  };
}
