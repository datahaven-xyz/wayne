import type { FileWithPath } from '@mantine/dropzone';
import type { ReplicationLevel } from '@storagehub-sdk/core';
import { useStorageRequestQuery } from '@/hooks/chain/substrate/useStorageRequestQuery';
import { useIssueStorageRequestContract } from '@/hooks/dataHaven/contracts/useIssueStorageRequestContract';
import { usePeerIDs } from '@/hooks/dataHaven/msp/usePeerIDs';
import { useFileKey } from '@/hooks/dataHaven/storageHub/useFileKey';
import { useFileManager } from '@/hooks/dataHaven/storageHub/useFileManager';
import { useStorageHubClient } from '@/hooks/dataHaven/storageHub/useStorageHubClient';

type Props = {
  fileLocation: string;
  bucketId: string;
  file: FileWithPath | undefined;
  replicas?: number;
  replicationLevel: ReplicationLevel;
  onSuccess?: () => void;
};

export function useStorageRequestContract({
  onSuccess,
  fileLocation,
  bucketId,
  file,
  replicas,
  replicationLevel,
}: Props) {
  const client = useStorageHubClient();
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
    hash,
    isLoading: isIssueStorageRequestLoading,
    isSuccess,
    isError,
    error,
  } = useIssueStorageRequestContract({
    bucketId,
    fileLocation,
    fingerprint: fingerprintHex as `0x${string}` | undefined,
    fileSize,
    peerIds: peerIDs,
    replicationLevel,
    replicas,
    onSuccess: onSuccess,
  });

  const isStorageError = Boolean(isFileManagerError) || Boolean(isError);
  const storageError = fileManagerError || error;

  return {
    exists: storageRequestResult?.exists,
    hash,
    createStorageRequest: issueStorageRequest,
    isLoading: isIssueStorageRequestLoading,
    error: storageError,
    isError: isStorageError,
    isSuccess,
    isDisabled: isDisabled || !fingerprintHex,
  };
}
