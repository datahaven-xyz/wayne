import type { FileWithPath } from '@mantine/dropzone';
import type { ReplicationLevel } from '@storagehub-sdk/core';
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
import { useIssueStorageRequestContract } from '@/hooks/dataHaven/contracts/useIssueStorageRequestContract';

type Props = {
  fileLocation: string;
  bucketId: string;
  file: FileWithPath | undefined;
  replicas?: number;
  replicationLevel: ReplicationLevel;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useStorageRequestContract({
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
    issueStorageRequest,
    data: hash,
    isPending,
    isSuccess,
    isError,
    error,
  } = useIssueStorageRequestContract({
    bucketId,
  });

  // const {
  //   data: hash,
  //   mutate,
  //   isPending,
  //   error,
  //   isSuccess,
  //   isError,
  // } = useMutation({
  //   mutationFn: async () => {
  //     return await storageHubService.issueStorageRequest({
  //       client: client!,
  //       mspId: chain.mspId,
  //       bucketId,
  //       fileLocation,
  //       fingerprint: fingerprintHex as Address,
  //       fileSize,
  //       peerIds: peerIDs!,
  //       replicas,
  //       replicationLevel,
  //     });
  //   },
  // });

  const {
    isSuccess: isSuccessWaitForTxAndConfirm,
    txData,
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
    exists: storageRequestResult?.exists,
    hash,
    createStorageRequest: mutate,
    isLoading: isPending || isLoading,
    error: storageError,
    isError: isStorageError,
    isSuccess: isSuccessWaitForTxAndConfirm && isSuccess,
    isDisabled,
    txData,
  };
}
