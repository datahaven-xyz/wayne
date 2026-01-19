'use client';

import { useEstimateFeesPerGas } from 'wagmi';
import { useChainConfig } from '@/hooks/useChainConfig';

interface UseGasEstimateOptions {
  enabled?: boolean;
}

export function useGasEstimate(options: UseGasEstimateOptions = {}) {
  const { enabled = true } = options;
  const chain = useChainConfig();

  const {
    data: feeData,
    isLoading,
    isError,
    error,
    refetch,
  } = useEstimateFeesPerGas({
    chainId: chain.id,
    query: {
      enabled,
    },
  });

  return {
    gas: BigInt('1500000'),
    maxFeePerGas: feeData?.maxFeePerGas,
    maxPriorityFeePerGas: feeData?.maxPriorityFeePerGas,
    isLoading,
    isError,
    error,
    refetch,
  };
}
