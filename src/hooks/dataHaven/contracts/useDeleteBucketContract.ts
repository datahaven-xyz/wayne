'use client';

import { filesystemAbi } from '@storagehub-sdk/core';
import { useCallback, useMemo } from 'react';
import type { Abi } from 'viem';
import { useWriteContractAndConfirm } from '@/hooks/chain/EVM/useWriteContractAndConfirm';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';
import { format0xPrefixId } from '@/utils/bucketId';

interface Props {
  bucketId?: string;
  onSuccess?: () => void;
  onSent?: () => void;
}

export function useDeleteBucketContract({
  bucketId,
  onSuccess,
  onSent,
}: Props) {
  const chain = useChainConfig();
  const { errorNotification } = useMspNotifications();

  const formattedBucketId = useMemo(
    () => (bucketId ? format0xPrefixId(bucketId) : undefined),
    [bucketId],
  );

  const args = useMemo(
    () => (formattedBucketId ? ([formattedBucketId] as const) : undefined),
    [formattedBucketId],
  );

  const {
    writeContract,
    data: hash,
    isPending,
    isSuccess,
    isError,
    error,
  } = useWriteContractAndConfirm({
    action: MSP_ACTIONS.deleteBucket,
    contractAbi: filesystemAbi as Abi,
    contractAddress: chain.filesystemContractAddress as `0x${string}`,
    functionName: 'deleteBucket',
    args,
    ready: !!args,
    chainId: chain.id,
    onConfirmed: onSuccess,
    onError: (contractError: Error) => {
      errorNotification({
        action: MSP_ACTIONS.deleteBucket,
        message: contractError.message,
      });
      console.error('Delete bucket error', contractError);
    },
    onSent: () => {
      onSent?.();
    },
  });

  const deleteBucket = useCallback(() => {
    if (!formattedBucketId) {
      errorNotification({
        action: MSP_ACTIONS.deleteBucket,
        message: 'Bucket ID is not available',
      });
      return;
    }

    writeContract();
  }, [errorNotification, formattedBucketId, writeContract]);

  return {
    hash,
    deleteBucket,
    isLoading: isPending,
    error,
    isSuccess,
    isError,
    isDisabled: !args,
  };
}
