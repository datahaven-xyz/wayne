'use client';

import { filesystemAbi } from '@storagehub-sdk/core';
import { useCallback, useMemo } from 'react';
import { type Abi, stringToHex } from 'viem';
import { useWriteContractAndConfirm } from '@/hooks/chain/EVM/useWriteContractAndConfirm';
import { useValuePropositions } from '@/hooks/dataHaven/msp/useDhSdk';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';

type Props = {
  bucketName?: string;
  isPrivate?: boolean;
  onSuccess?: () => void;
};

export function useCreateBucketContract({
  bucketName,
  isPrivate = false,
  onSuccess,
}: Props) {
  const chain = useChainConfig();
  const { data: valuePropositions, isLoading: isValuePropositionsLoading } =
    useValuePropositions();
  const { errorNotification } = useMspNotifications();
  const valuePropId = valuePropositions?.[0]?.id as `0x${string}` | undefined;

  const args = useMemo(() => {
    if (!bucketName || !valuePropId) {
      return undefined;
    }

    return [
      chain.mspId,
      stringToHex(bucketName),
      isPrivate,
      valuePropId,
    ] as const;
  }, [bucketName, chain.mspId, isPrivate, valuePropId]);

  const {
    writeContract,
    data: hash,
    isPending,
    isSuccess,
    isError,
    error,
  } = useWriteContractAndConfirm({
    action: MSP_ACTIONS.createBucket,
    contractAbi: filesystemAbi as Abi,
    contractAddress: chain.filesystemContractAddress as `0x${string}`,
    functionName: 'createBucket',
    args,
    ready: !!args,
    chainId: chain.id,
    onConfirmed: onSuccess,
    onError: (contractError: Error) => {
      errorNotification({
        action: MSP_ACTIONS.createBucket,
        message: contractError.message,
      });
      console.error('Create bucket error', contractError);
    },
    onSent: () => {
      console.log('Create bucket transaction submitted');
    },
  });

  const createBucket = useCallback(() => {
    if (!valuePropId) {
      errorNotification({
        action: MSP_ACTIONS.createBucket,
        message: 'Value proposition is not available',
      });
      return;
    }

    writeContract();
  }, [errorNotification, valuePropId, writeContract]);

  return {
    hash,
    createBucket,
    isLoading: isPending || isValuePropositionsLoading,
    error,
    isSuccess,
    isError,
  };
}
