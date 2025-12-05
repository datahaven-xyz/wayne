'use client';

import { filesystemAbi, ReplicationLevel } from '@storagehub-sdk/core';
import { useCallback, useMemo } from 'react';
import { type Abi, stringToHex } from 'viem';
import { useWriteContractAndConfirm } from '@/hooks/chain/EVM/useWriteContractAndConfirm';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';
import { format0xPrefixId } from '@/utils/bucketId';

interface Props {
  bucketId?: string;
  fileLocation?: string;
  fingerprint?: `0x${string}`;
  fileSize?: bigint;
  peerIds?: string[];
  replicationLevel?: ReplicationLevel;
  replicas?: number;
  mspId?: string;
  onSuccess?: () => void;
}

export function useIssueStorageRequestContract({
  bucketId,
  fileLocation,
  fingerprint,
  fileSize,
  peerIds,
  replicationLevel = ReplicationLevel.Custom,
  replicas = 1,
  mspId,
  onSuccess,
}: Props) {
  const chain = useChainConfig();
  const { errorNotification } = useMspNotifications();
  const resolvedMspId = mspId ?? chain.mspId;

  const args = useMemo(() => {
    if (
      !bucketId ||
      !fileLocation ||
      !fingerprint ||
      fileSize === undefined ||
      !resolvedMspId ||
      !peerIds ||
      peerIds.length === 0
    ) {
      return undefined;
    }

    const formattedBucketId = format0xPrefixId(bucketId);
    const locationHex = stringToHex(fileLocation);
    const formattedFingerprint = format0xPrefixId(fingerprint);
    const formattedMspId = format0xPrefixId(resolvedMspId);
    const peerIdsHex = peerIds.map((peerId) => stringToHex(peerId));

    return [
      formattedBucketId,
      locationHex,
      formattedFingerprint,
      fileSize,
      formattedMspId,
      peerIdsHex,
      replicationLevel,
      replicas,
    ] as const;
  }, [
    bucketId,
    fileLocation,
    fingerprint,
    fileSize,
    peerIds,
    replicationLevel,
    replicas,
    resolvedMspId,
  ]);

  const {
    writeContract,
    data: hash,
    isPending,
    isSuccess,
    isError,
    error,
  } = useWriteContractAndConfirm({
    action: MSP_ACTIONS.fileUpload,
    contractAbi: filesystemAbi as Abi,
    contractAddress: chain.filesystemContractAddress as `0x${string}`,
    functionName: 'issueStorageRequest',
    args,
    ready: !!args,
    chainId: chain.id,
    onConfirmed: onSuccess,
    onError: (contractError: Error) => {
      errorNotification({
        action: MSP_ACTIONS.fileUpload,
        message: contractError.message,
      });
      console.error('Issue storage request error', contractError);
    },
  });

  const issueStorageRequest = useCallback(() => {
    if (!args) {
      errorNotification({
        action: MSP_ACTIONS.fileUpload,
        message: 'Storage request parameters are not ready',
      });
      return;
    }

    writeContract();
  }, [args, errorNotification, writeContract]);

  return {
    hash,
    issueStorageRequest,
    isLoading: isPending,
    error,
    isSuccess,
    isError,
    isDisabled: !args,
  };
}
