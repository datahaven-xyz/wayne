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
import { useBucket } from '../msp/useDhSdk';

interface Props {
  bucketId?: string;
  onSuccess?: () => void;
  onSent?: () => void;
  enabled?: boolean;
}

export function useDeleteBucketContract({
  bucketId,
  onSuccess,
  onSent,
  enabled = false,
}: Props) {
  const chain = useChainConfig();
  const { errorNotification } = useMspNotifications();
  const bucket = useBucket(bucketId ?? '');
  const isBucketEmpty = useMemo(
    () => bucket && bucket.data?.fileCount === 0,
    [bucket],
  );

  const formattedBucketId = useMemo(
    () => (bucketId ? format0xPrefixId(bucketId) : undefined),
    [bucketId],
  );

  const args = useMemo(
    () =>
      formattedBucketId && enabled && isBucketEmpty
        ? ([formattedBucketId] as const)
        : undefined,
    [formattedBucketId, enabled, isBucketEmpty],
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
    if (!isBucketEmpty) {
      errorNotification({
        action: MSP_ACTIONS.deleteBucket,
        message: 'Bucket is not empty',
      });
      return;
    }

    writeContract();
  }, [errorNotification, isBucketEmpty, formattedBucketId, writeContract]);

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
