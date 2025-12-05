'use client';

import { useEffect, useState } from 'react';
import { type Address, encodeFunctionData } from 'viem';
import {
  type Config,
  type UseWriteContractReturnType,
  useWriteContract,
} from 'wagmi';
import type { ContractFunction } from '@/hooks/chain/EVM/functions';
import {
  PROXY_CONTRACT_ADDRESS,
  ProxyContractABI,
} from '@/hooks/chain/EVM/proxy/constants';
import type { UseContractHookProps } from '@/hooks/chain/EVM/useWriteContractAndConfirm';

interface UseProxyParams extends UseContractHookProps {
  proxiedAddress: Address | undefined;
  callToAddress: Address | undefined;
  chainId?: number;
  onSent?: (hash?: string) => void;
  onError?: (error: Error) => void;
}

type UseProxyReturnType = Omit<
  UseWriteContractReturnType<Config, unknown>,
  'writeContract'
> & {
  writeContract: VoidFunction;
};

export function useProxy({
  proxiedAddress,
  callToAddress,
  contractAbi,
  args,
  functionName,
  chainId,
  onSent,
  onError,
}: UseProxyParams): UseProxyReturnType {
  const [callData, setCallData] = useState('');

  const writeContractReturn = useWriteContract();
  const { writeContract, data, isPending, isError, error } =
    writeContractReturn;

  useEffect(() => {
    if (
      callToAddress &&
      !args?.some((arg) => arg === undefined || arg === null)
    ) {
      setCallData(
        encodeFunctionData<readonly object[], ContractFunction>({
          abi: contractAbi,
          functionName,
          args,
        }),
      );
    }
  }, [args, contractAbi, functionName, callToAddress]);

  const write = (): void =>
    writeContract(
      {
        abi: ProxyContractABI,
        address: PROXY_CONTRACT_ADDRESS,
        functionName: 'proxy',
        chainId,
        /// @dev Dispatch the given subcall (`callTo`, `callData`) from an account that the sender
        /// is authorized for through `addProxy`

        /// @param real The account that the proxy will make a call on behalf of
        /// @param callTo Recipient of the call to be made by the `real` account
        /// @param callData Data of the call to be made by the `real` account
        args: [
          proxiedAddress as Address,
          callToAddress as Address,
          callData as Address,
        ],
      },
      {
        onSuccess: onSent,
        onError: onError,
      },
    );

  return {
    ...writeContractReturn,
    data,
    writeContract: write,
    error,
    isError,
    isPending,
  };
}
