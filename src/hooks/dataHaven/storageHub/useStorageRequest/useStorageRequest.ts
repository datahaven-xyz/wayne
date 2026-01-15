import type { FileWithPath } from '@mantine/dropzone';
import type { ReplicationLevel } from '@storagehub-sdk/core';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import type { Address } from 'viem';
import { useWaitForTxAndConfirm } from '@/hooks/chain/EVM/useWaitForTxAndConfirm';
import { useStorageRequestQuery } from '@/hooks/chain/substrate/useStorageRequestQuery';
import { usePeerIDs } from '@/hooks/dataHaven/msp/usePeerIDs';
import {
  MAX_INLINE_FILE_KEY_SIZE,
  useFileKey,
} from '@/hooks/dataHaven/storageHub/useFileKey';
import { useStorageHubClient } from '@/hooks/dataHaven/storageHub/useStorageHubClient';
import { useChainConfig } from '@/hooks/useChainConfig';
import { storageHubService } from '@/services/storageHubService';
import { computeFingerprintHex } from '@/utils/storage-hub/computeFingerprint';

type Props = {
  fileLocation: string;
  bucketId: string;
  file: FileWithPath | undefined;
  replicas?: number;
  replicationLevel: ReplicationLevel;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

const StorageRequestPhase = {
  Idle: 'idle',
  Fingerprinting: 'fingerprinting',
  Submitting: 'submitting',
} as const;
type StorageRequestPhase =
  (typeof StorageRequestPhase)[keyof typeof StorageRequestPhase];

export function useStorageRequest({
  onSuccess,
  onError,
  fileLocation,
  bucketId,
  file,
  replicas,
  replicationLevel,
}: Props) {
  const [phase, setPhase] = useState<StorageRequestPhase>(
    StorageRequestPhase.Idle,
  );
  const client = useStorageHubClient();
  const chain = useChainConfig();
  const { peerIDs } = usePeerIDs();

  const fileSize = BigInt(file?.size ?? 0);
  const isDisabled = !client || !fileLocation || !bucketId || !file;

  const fileSizeBytes = file?.size ?? 0;
  const shouldComputeFileKey =
    fileSizeBytes > 0 && fileSizeBytes <= MAX_INLINE_FILE_KEY_SIZE;
  const { fileKey } = useFileKey({
    file,
    bucketId,
    fileLocation,
    enabled: shouldComputeFileKey,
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
      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ useStorageRequest.ts:66 ░▒▒▓▓████████████████████\x1b[0m',
      );
      if (!file) throw new Error('File not ready');
      setPhase(StorageRequestPhase.Fingerprinting);
      const fingerprintHex = await computeFingerprintHex(file);
      setPhase(StorageRequestPhase.Submitting);

      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ useStorageRequest.ts:80 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* fingerprintHex = ');
      console.log(fingerprintHex);
      console.log(
        '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
      );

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
      });
    },
    onError: () => {
      setPhase(StorageRequestPhase.Idle);
    },
    onSuccess: () => {
      setPhase(StorageRequestPhase.Idle);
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
    Boolean(isError) || Boolean(isWaitForTxAndConfirmError);
  const storageError = error || waitForTxAndConfirmError;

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
    isFingerprinting: phase === StorageRequestPhase.Fingerprinting,
    storageRequestPhase: phase,
  };
}
