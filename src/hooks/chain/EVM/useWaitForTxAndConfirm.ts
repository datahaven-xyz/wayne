import { useEffect } from 'react';
import { useWaitForTransactionReceipt } from '@/hooks/chain/EVM/common';
import { useEffectDebugger } from '@/hooks/debug/useEffectDebug';
import { useWalletNotifications } from '@/hooks/notifications/useWalletNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';

type Props = {
  hash: `0x${string}` | undefined;
  onSuccess?: () => void;
  onError?: (message: string) => void;
  title?: string;
  message?: string;
};

export function useWaitForTxAndConfirm({
  hash,
  onSuccess,
  onError,
  title,
  message,
}: Props) {
  const chain = useChainConfig();
  const { transactionSuccess, transactionSubmitted, transactionError } =
    useWalletNotifications();

  const { isSuccess, data, isFetching, error } = useWaitForTransactionReceipt({
    hash: hash,
    chainId: chain.id,
  });

  useEffectDebugger(() => {
    if (isSuccess) {
      transactionSuccess({
        txHash: hash,
        blockHash: data.blockHash,
        // url: chain.getTransactionUrl(
        //   data.blockHash,
        //   hash as `0x${string}`,
        // ),
        title,
        message,
      });
      console.log('transactionSuccess', data);
      console.log('hash', hash);
      console.log('chain ID', chain.id);
      onSuccess?.();
    }
  }, [
    isSuccess,
    data,
    hash,
    transactionSuccess,
    title,
    message,
    chain,
    onSuccess,
  ]);

  useEffect(() => {
    if (error) {
      transactionError({
        error: error,
        source: 'useWaitForTxAndConfirm',
      });
      onError?.(error.message);
    }
  }, [transactionError, onError, error]);

  useEffect(() => {
    if (isFetching) {
      transactionSubmitted({
        txHash: hash,
        title,
        message,
      });
    }
  }, [transactionSubmitted, title, message, hash, isFetching]);

  return {
    isLoading: isFetching,
    isError: !!error,
    error: error,
    isSuccess: isSuccess,
    txData: data,
  };
}
