'use client';

import { useEstimateFeesPerGas } from 'wagmi';
import { useChainConfig } from '@/hooks/useChainConfig';

interface UseGasEstimateOptions {
  enabled?: boolean;
}

// ts-unused-exports:disable-next-line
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
    maxFeePerGas: feeData?.maxFeePerGas,
    maxPriorityFeePerGas: feeData?.maxPriorityFeePerGas,
    isLoading,
    isError,
    error,
    refetch,
  };
}
