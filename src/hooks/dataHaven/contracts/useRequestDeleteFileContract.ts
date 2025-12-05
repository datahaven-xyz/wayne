'use client';

import { FileOperation, filesystemAbi } from '@storagehub-sdk/core';
import { useCallback, useMemo } from 'react';
import type { Abi } from 'viem';
import { stringToHex } from 'viem';
import { useWriteContractAndConfirm } from '@/hooks/chain/EVM/useWriteContractAndConfirm';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';

type RequestDeleteFileArgs = readonly [
  readonly [`0x${string}`, FileOperation],
  `0x${string}`,
  `0x${string}`,
  `0x${string}`,
  bigint,
  `0x${string}`,
];

interface Props {
  fileKey?: `0x${string}`;
  signature?: `0x${string}`;
  bucketId?: `0x${string}`;
  location?: string;
  size?: bigint;
  fingerprint?: `0x${string}`;
  onSuccess?: () => void;
}

export function useRequestDeleteFileContract({
  fileKey,
  signature,
  bucketId,
  location,
  size,
  fingerprint,
  onSuccess,
}: Props) {
  const chain = useChainConfig();
  const { errorNotification } = useMspNotifications();

  const args = useMemo<RequestDeleteFileArgs | undefined>(() => {
    if (
      !fileKey ||
      !signature ||
      !bucketId ||
      !location ||
      size === undefined ||
      !fingerprint
    ) {
      return undefined;
    }

    const signedIntention: RequestDeleteFileArgs[0] = [
      fileKey,
      FileOperation.Delete,
    ];

    return [
      signedIntention,
      signature,
      bucketId,
      stringToHex(location),
      size,
      fingerprint,
    ] as const;
  }, [fileKey, signature, bucketId, location, size, fingerprint]);

  const {
    writeContract,
    data: hash,
    isPending,
    isSuccess,
    isError,
    error,
  } = useWriteContractAndConfirm({
    action: MSP_ACTIONS.fileDelete,
    contractAbi: filesystemAbi as Abi,
    contractAddress: chain.filesystemContractAddress as `0x${string}`,
    functionName: 'requestDeleteFile',
    args,
    ready: !!args,
    chainId: chain.id,
    onConfirmed: onSuccess,
    onError: (contractError: Error) => {
      errorNotification({
        action: MSP_ACTIONS.fileDelete,
        message: contractError.message,
      });
      console.error('Request delete file error', contractError);
    },
  });

  const requestDeleteFile = useCallback(() => {
    if (!args) {
      errorNotification({
        action: MSP_ACTIONS.fileDelete,
        message: 'Delete file parameters are not ready',
      });
      return;
    }

    writeContract();
  }, [errorNotification, args, writeContract]);

  return {
    hash,
    requestDeleteFile,
    isLoading: isPending,
    error,
    isSuccess,
    isError,
    isDisabled: !args,
  };
}
