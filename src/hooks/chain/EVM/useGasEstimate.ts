'use client';

import { useEstimateFeesPerGas } from 'wagmi';
import { useChainConfig } from '@/hooks/useChainConfig';

interface GasParams {
  gas?: bigint;
  maxFeePerGas?: bigint;
  maxPriorityFeePerGas?: bigint;
}

interface UseGasEstimateOptions {
  enabled?: boolean;
  gas?: bigint;
}

export function useGasEstimate(options: UseGasEstimateOptions = {}) {
  const { enabled = true, gas } = options;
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

  const gasParams: GasParams = {
    gas,
    maxFeePerGas: feeData?.maxFeePerGas,
    maxPriorityFeePerGas: feeData?.maxPriorityFeePerGas,
  };

  return {
    gasParams,
    maxFeePerGas: feeData?.maxFeePerGas,
    maxPriorityFeePerGas: feeData?.maxPriorityFeePerGas,
    isLoading,
    isError,
    error,
    refetch,
  };
}
