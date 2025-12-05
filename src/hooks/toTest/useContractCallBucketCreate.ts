'use client';

import { filesystemAbi } from '@storagehub-sdk/core';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Abi } from 'viem';
import { useWriteContractAndConfirm } from '@/hooks/chain/EVM/useWriteContractAndConfirm';
import { useValuePropositions } from '@/hooks/dataHaven/msp/useDhSdk';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';

interface CreateBucketParams {
  bucketName: string;
  isPrivate?: boolean;
}

type Props = {
  onSuccess?: () => void;
};

export function useContractCallBucketCreate({ onSuccess }: Props) {
  const chain = useChainConfig();
  const { data: valuePropositions, isLoading: isValuePropositionsLoading } =
    useValuePropositions();
  const { errorNotification } = useMspNotifications();
  const valuePropId = valuePropositions?.[0]?.id as `0x${string}` | undefined;
  const [pendingParams, setPendingParams] = useState<CreateBucketParams | null>(
    null,
  );

  const args = useMemo(() => {
    if (!pendingParams || !valuePropId) {
      return undefined;
    }

    return [
      pendingParams.bucketName,
      valuePropId,
      pendingParams.isPrivate ?? false,
    ] as const;
  }, [pendingParams, valuePropId]);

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

  useEffect(() => {
    if (!args) {
      return;
    }

    writeContract();
  }, [args, writeContract]);

  const createBucket = useCallback(
    (params: CreateBucketParams) => {
      if (!valuePropId) {
        errorNotification({
          action: MSP_ACTIONS.createBucket,
          message: 'Value proposition is not available',
        });
        return;
      }

      setPendingParams(params);
    },
    [errorNotification, valuePropId],
  );

  return {
    hash,
    createBucket,
    isLoading: isPending || isValuePropositionsLoading,
    error,
    isSuccess,
    isError,
  };
}
