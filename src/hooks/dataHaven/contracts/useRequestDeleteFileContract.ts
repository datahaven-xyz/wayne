'use client';

import { FileOperation, filesystemAbi } from '@storagehub-sdk/core';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { type Abi, stringToHex } from 'viem';
import { useWriteContractAndConfirm } from '@/hooks/chain/EVM/useWriteContractAndConfirm';
import { useSignIntention } from '@/hooks/dataHaven/contracts/useSignIntention';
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

type RequestDeleteFileArgs = readonly [
  readonly [`0x${string}`, number],
  `0x${string}`,
  `0x${string}`,
  `0x${string}`,
  bigint,
  `0x${string}`,
];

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

  const [shouldSubmit, setShouldSubmit] = useState(false);

  const {
    signIntention,
    signedIntention,
    signature,
    isSigning,
    error: signError,
    reset: resetSigning,
  } = useSignIntention({
    fileKey: fileInfo?.fileKey ?? file.fileKey,
    operation: FileOperation.Delete,
    enabled,
    onError,
  });

  useEffect(() => {
    if (!fileInfo?.fileKey) {
      resetSigning();
      setShouldSubmit(false);
      return;
    }

    resetSigning();
    setShouldSubmit(false);
  }, [fileInfo?.fileKey, resetSigning]);

  const args = useMemo<RequestDeleteFileArgs | undefined>(() => {
    if (!fileInfo || !signedIntention || !signature) {
      return undefined;
    }

    return [
      signedIntention,
      signature,
      format0xPrefixId(fileInfo.bucketId),
      stringToHex(fileInfo.location),
      BigInt(fileInfo.size),
      format0xPrefixId(fileInfo.fingerprint),
    ] as const;
  }, [fileInfo, signedIntention, signature]);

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

  useEffect(() => {
    if (!shouldSubmit || !args) {
      return;
    }

    writeContract();
    setShouldSubmit(false);
  }, [args, shouldSubmit, writeContract]);

  const requestDeleteFile = useCallback(async () => {
    if (!fileInfo) {
      errorNotification({
        action: MSP_ACTIONS.fileDelete,
        message: 'Delete file parameters are not ready',
      });
      return;
    }

    try {
      await signIntention();
      setShouldSubmit(true);
    } catch (signIntentionError) {
      const errorToNotify =
        signIntentionError instanceof Error
          ? signIntentionError
          : new Error('Failed to sign delete intention');
      errorNotification({
        action: MSP_ACTIONS.fileDelete,
        message: errorToNotify.message,
      });
      onError?.(errorToNotify);
    }
  }, [errorNotification, fileInfo, onError, signIntention]);

  const isErrorFinal = isError || isErrorFileInfo || !!signError;
  const errorFinal = error || errorFileInfo || signError;

  return {
    hash,
    requestDeleteFile,
    isLoading: isPending || isSigning,
    error: errorFinal,
    isSuccess: isSuccess && !isErrorFinal,
    isError: isErrorFinal,
    isDisabled: !args || isSigning,
  };
}
