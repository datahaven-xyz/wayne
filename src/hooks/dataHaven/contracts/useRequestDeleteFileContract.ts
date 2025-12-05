'use client';

import { FileOperation, filesystemAbi } from '@storagehub-sdk/core';
import { useCallback, useMemo } from 'react';
import type { Abi } from 'viem';
import { stringToHex } from 'viem';
import { useWriteContractAndConfirm } from '@/hooks/chain/EVM/useWriteContractAndConfirm';
import { useFileInfo } from '@/hooks/dataHaven/msp/useDhSdk';
import { useFileListInvalidateInterval } from '@/hooks/dataHaven/msp/useFileList';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';
import type { DappFile } from '@/services/mspService/types';

type RequestDeleteFileArgs = readonly [
  readonly [`0x${string}`, FileOperation],
  `0x${string}`,
  `0x${string}`,
  `0x${string}`,
  bigint,
  `0x${string}`,
];

type Props = {
  bucketId: string;
  file: DappFile;
  enabled: boolean;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  onCalled?: () => void;
};

export function useRequestDeleteFileContract({
  bucketId,
  file,
  enabled,
  onSuccess,
  onError,
  onCalled,
}: Props) {
  const chain = useChainConfig();
  const { errorNotification } = useMspNotifications();

  const {
    data: fileInfo,
    isError: isErrorFileInfo,
    error: errorFileInfo,
  } = useFileInfo({ bucketId, fileKey: file.fileKey, enabled: enabled });
  const { startInvalidationInterval } = useFileListInvalidateInterval();

  const isDisabled = !client || !bucketId || !fileInfo;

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
  }, [bucketId]);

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
