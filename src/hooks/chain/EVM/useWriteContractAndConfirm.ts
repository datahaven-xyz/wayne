'use client';

import { useEffect, useRef } from 'react';
import type { Abi, Address, Chain, ContractFunctionName } from 'viem';
import {
  type Config,
  type UseWriteContractReturnType,
  useSimulateContract,
  useWaitForTransactionReceipt,
  useWriteContract,
} from 'wagmi';
import { useProxy } from '@/hooks/chain/EVM/proxy/useProxy';
import { useWalletNotifications } from '@/hooks/notifications/useWalletNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';
import { useReownChain } from '@/hooks/useReownChain';
import { useProxiedAddress } from '@/state/proxiedAddress';

export interface UseContractHookProps<
  abi extends Abi | readonly unknown[] = Abi,
  functionName extends ContractFunctionName<
    abi,
    'nonpayable' | 'payable'
  > = ContractFunctionName<abi, 'nonpayable' | 'payable'>,
> {
  args?: readonly unknown[];
  contractAbi: abi;
  functionName: functionName;
  value?: bigint;
}

interface Props extends UseContractHookProps {
  action?: string;
  allowProxy?: boolean;
  contractAddress: Address;
  ready?: boolean;
  validateGas?: boolean;
  chainId?: number;
  gas?: bigint;

  onSent?: () => void;
  onConfirmed?: () => void;
  onFetched?: () => void;
  onError?: (error: Error) => void;
}

type UseWriteContractAndConfirmReturnType = Omit<
  UseWriteContractReturnType<Config, unknown>,
  'writeContract'
> & {
  writeContract: VoidFunction;
  isValidatingGas?: boolean;
  gasValidationError?: Error | null;
};

// ts-unused-exports:disable-next-line
export function useWriteContractAndConfirm({
  action,
  args,
  allowProxy = false,
  contractAbi,
  contractAddress,
  functionName,
  ready = true,
  validateGas = true,
  chainId,
  gas,
  onSent,
  onConfirmed,
  onFetched,
  value,
  onError,
}: Props): UseWriteContractAndConfirmReturnType {
  const chainConfig = useChainConfig();
  const { proxiedAddress } = useProxiedAddress();
  const callbacksRef = useRef({ onConfirmed });
  const chainIdToUse = chainId ?? chainConfig.id;
  const reownChain = useReownChain(chainIdToUse);

  const {
    transactionSuccess,
    transactionSubmitted,
    transactionError: notifyTransactionError,
  } = useWalletNotifications();

  const isUsingProxy = allowProxy && !!proxiedAddress;

  const {
    isLoading: isValidatingGas,
    isError: hasGasValidationError,
    error: gasValidationError,
  } = useSimulateContract({
    abi: contractAbi,
    address: contractAddress,
    functionName,
    args,
    query: {
      enabled: ready && validateGas && !isUsingProxy,
    },
    value,
    chainId: chainIdToUse,
  });

  useEffect(() => {
    callbacksRef.current = { onConfirmed };
  }, [onConfirmed]);

  const writeContractReturn = useWriteContract();
  const { writeContract, data, isPending, isError, error } =
    writeContractReturn;

  const write = (): void => {
    if (!ready) {
      const readinessError = new Error(
        'Transaction not ready: required parameters missing',
      );
      notifyTransactionError({
        error: readinessError,
        action,
      });
      onError?.(readinessError);
      return;
    }

    if (validateGas && hasGasValidationError && gasValidationError) {
      notifyTransactionError({
        error: gasValidationError,
      });
      onError?.(gasValidationError);
      return;
    }

    writeContract(
      {
        abi: contractAbi,
        address: contractAddress,
        functionName,
        value,
        args,
        chain: reownChain as Chain,
        gas: gas ?? 1000000n,
      },
      {
        onSuccess(hash) {
          transactionSubmitted({
            txHash: hash,
          });
          onSent?.();
        },
        onError(writeError) {
          notifyTransactionError({
            error: writeError,
          });
        },
      },
    );
  };

  const {
    data: proxyData,
    writeContract: proxyWrite,
    error: proxyError,
    isError: isProxyError,
    isPending: isPendingProxy,
  } = useProxy({
    args,
    contractAbi,
    proxiedAddress: proxiedAddress as Address,
    callToAddress: isUsingProxy ? contractAddress : undefined,
    functionName,
    onSent(hash: string | undefined) {
      transactionSubmitted({
        txHash: hash,
      });
      onSent?.();
    },
    onError(proxyCallError: Error) {
      notifyTransactionError({
        error: proxyCallError,
      });
      onError?.(proxyCallError);
    },
  });

  const finalData = isUsingProxy ? proxyData : data;

  const {
    isSuccess,
    isError: isTransactionError,
    error: transactionError,
    isFetched,
    isFetching,
  } = useWaitForTransactionReceipt({
    hash: finalData,
  });

  useEffect(() => {
    if (isSuccess) {
      transactionSuccess({
        title: action,
        txHash: finalData,
        url: chainConfig.getTransactionUrl?.({ txHash: finalData }),
      });
      console.log('writeContract internal onConfirmed');
      callbacksRef.current.onConfirmed?.();
    }
  }, [
    isSuccess,
    finalData,
    transactionSuccess,
    chainConfig.getTransactionUrl,
    action,
  ]);

  useEffect(() => {
    if (isTransactionError) {
      notifyTransactionError({
        error: transactionError,
      });
      onError?.(transactionError);
    }
  }, [isTransactionError, transactionError, onError, notifyTransactionError]);

  useEffect(() => {
    if (isFetched) {
      onFetched?.();
    }
  }, [isFetched, onFetched]);

  return {
    ...writeContractReturn,
    data: finalData,
    writeContract: isUsingProxy ? proxyWrite : write,
    isPending: isFetching || isPendingProxy || isPending,
    isSuccess,
    isError: isProxyError || isError || (validateGas && hasGasValidationError),
    error: proxyError || error,
    isValidatingGas: validateGas ? isValidatingGas : undefined,
    gasValidationError:
      validateGas && hasGasValidationError
        ? new Error('Error Estimating Gas')
        : undefined,
  };
}
