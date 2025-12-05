'use client';

import { FileOperation, filesystemAbi } from '@storagehub-sdk/core';
import { useCallback, useMemo } from 'react';
import type { Abi } from 'viem';
import { useWriteContractAndConfirm } from '@/hooks/chain/EVM/useWriteContractAndConfirm';
import { useFileInfo } from '@/hooks/dataHaven/msp/useDhSdk';
import { useFileListInvalidateInterval } from '@/hooks/dataHaven/msp/useFileList';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';
import type { DappFile } from '@/services/mspService/types';
import { format0xPrefixId } from '@/utils/bucketId';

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

  const args = useMemo(() => {
    if (!fileInfo) return undefined;
    return [format0xPrefixId(fileInfo.fileKey), FileOperation.Delete] as const;
  }, [fileInfo]);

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
    onSent: () => {
      onCalled?.();
    },
    onConfirmed: () => {
      onSuccess?.();
      startInvalidationInterval();
    },
    onError: (contractError: Error) => {
      onError?.(contractError);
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

  const isErrorFinal = isError || isErrorFileInfo;
  const errorFinal = error || errorFileInfo;

  return {
    hash,
    requestDeleteFile,
    isLoading: isPending,
    error: errorFinal,
    isSuccess: isSuccess && !isErrorFinal,
    isError: isErrorFinal,
    isDisabled: !args,
  };
}
