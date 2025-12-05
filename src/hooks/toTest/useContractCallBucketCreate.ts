'use client';

import { filesystemAbi } from '@storagehub-sdk/core';
import { useEffect, useMemo, useState } from 'react';
import { type Abi, stringToHex } from 'viem';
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

  const {
    writeContract,
    data: hash,
    isPending,
    isSuccess,
    isError,
    error,
  } = useWriteContractAndConfirm({
    action: MSP_ACTIONS.CREATE_BUCKET as Parameters<
      typeof useWriteContractAndConfirm
    >[0]['action'],
    contractAbi: filesystemAbi as Abi,
    contractAddress: chain.filesystemContractAddress as `0x${string}`,
    functionName: 'createBucket',
    args,
    ready: !!args,
    chainId: chain.id,
    onConfirmed: onSuccess,
    onError: (contractError: Error) => {
      errorNotification({
        action: MSP_ACTIONS.CREATE_BUCKET,
        message: contractError.message,
      });
      console.error('Create bucket error', contractError);
    },
    onSent: () => {
      console.log('Create bucket transaction submitted');
    },
  });

  return {
    hash,
    createBucket: writeContract,
    isLoading: isPending || isValuePropositionsLoading,
    error,
    isSuccess,
    isError,
  };
}
