'use client';

import { filesystemAbi } from '@storagehub-sdk/core';
import type { Chain } from 'viem';
import { stringToHex } from 'viem';
import { useWriteContract } from '@/hooks/chain/EVM/common';
import { useValuePropositions } from '@/hooks/dataHaven/msp/useDhSdk';
import { useChainConfig } from '@/hooks/useChainConfig';
import { createReownChain } from '@/utils/createChain';

interface UseContractCallBucketCreateParams {
  bucketName: string;
}

interface UseContractCallBucketCreateReturn {
  createBucket: () => void;
  txHash: `0x${string}` | undefined;
  isPending: boolean;
  isError: boolean;
  error: Error | null;
}

export function useContractCallBucketCreate(
  params: UseContractCallBucketCreateParams,
): UseContractCallBucketCreateReturn {
  const chain = useChainConfig();
  const { data: valuePropositions } = useValuePropositions();
  const valuePropId = valuePropositions?.[0]?.id as `0x${string}`;
  const { writeContract, data, isPending, isError, error } = useWriteContract();
  const reownChain = createReownChain(chain);

  const createBucket = (): void => {
    const { bucketName } = params;

    if (!bucketName || !valuePropId) {
      // Basic guard for required params; keep hook minimal for testing
      console.error('useContractCallBucketCreate: missing required params');
      return;
    }

    const contractParams = {
      address: chain.filesystemContractAddress,
      abi: filesystemAbi,
      functionName: 'createBucket',
      args: [chain.mspId, stringToHex(bucketName), false, valuePropId],
      //   chainId: chain.id,
      chain: reownChain as Chain,
    };

    console.log(contractParams);

    writeContract(contractParams);
  };

  return {
    createBucket,
    txHash: data as `0x${string}` | undefined,
    isPending,
    isError,
    error: (error as Error | null) ?? null,
  };
}
