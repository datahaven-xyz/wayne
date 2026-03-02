import type { FileWithPath } from '@mantine/dropzone';
import type { ReplicationLevel } from '@storagehub-sdk/core';
import { useMutation } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import { useWaitForTxAndConfirm } from '@/hooks/chain/EVM/useWaitForTxAndConfirm';
import { useStorageRequestQuery } from '@/hooks/chain/substrate/useStorageRequestQuery';
import { usePeerIDs } from '@/hooks/dataHaven/msp/usePeerIDs';
import { useStorageHubClient } from '@/hooks/dataHaven/storageHub/useStorageHubClient';
import { useChainConfig } from '@/hooks/useChainConfig';
import { getFingerprintAsync } from '@/services/filesService/filesAsyncService';
import { storageHubService } from '@/services/storageHubService';
import type { HexString } from '@/types/hex';

const prefix = '[useStorageRequest]';

type Props = {
  fileKey: HexString | undefined;
  fileLocation: string;
  bucketId: HexString;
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
  fileKey,
  fileLocation,
  bucketId,
  file,
  replicas,
  replicationLevel,
}: Props) {
  const fingerprintCache = useRef<Record<string, HexString>>({});
  const fingerprint = file?.name
    ? fingerprintCache.current[file.name]
    : undefined;
  const [phase, setPhase] = useState<StorageRequestPhase>(
    StorageRequestPhase.Idle,
  );
  const client = useStorageHubClient();
  const chain = useChainConfig();
  const { peerIDs } = usePeerIDs();

  const isDisabled = !client || !fileLocation || !bucketId || !file;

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
      if (!file) throw new Error(`${prefix} File not ready`);
      if (!client) throw new Error(`${prefix} Storage Hub client not ready`);
      if (!fileKey) throw new Error(`${prefix} File key not ready`);
      if (!bucketId) throw new Error(`${prefix} Bucket id not ready`);
      if (!fileLocation) throw new Error(`${prefix} File location not ready`);
      if (!peerIDs) throw new Error(`${prefix} Peer IDs not ready`);
      if (!replicationLevel)
        throw new Error(`${prefix} Replication level not ready`);

      let fingerprint = fingerprintCache.current[file.name];

      if (!fingerprint) {
        setPhase(StorageRequestPhase.Fingerprinting);
        fingerprint = await getFingerprintAsync(file);
        fingerprintCache.current[file.name] = fingerprint;
      }
      setPhase(StorageRequestPhase.Submitting);

      const fileSize = BigInt(file?.size ?? 0);

      return await storageHubService.issueStorageRequest({
        client: client!,
        mspId: chain.mspId,
        bucketId,
        fileLocation,
        fingerprint,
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
    onSuccess,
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
    fingerprint,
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
