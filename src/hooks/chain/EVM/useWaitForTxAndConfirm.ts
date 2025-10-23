import { useEffect } from 'react';
import { useWaitForTransactionReceipt } from '@/hooks/chain/EVM/common';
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

  const receipt = useWaitForTransactionReceipt({
    hash: hash,
    chainId: chain.id,
  });

  const isLoading = receipt?.isFetching;

  useEffect(() => {
    if (receipt?.isSuccess) {
      transactionSuccess({
        txHash: hash,
        blockHash: receipt?.data.blockHash,
        // url: chain.getTransactionUrl(
        //   receipt?.data.blockHash,
        //   hash as `0x${string}`,
        // ),
        title,
        message,
      });
      console.log('transactionSuccess', receipt?.data);
      console.log('hash', hash);
      console.log('chain ID', chain.id);
      onSuccess?.();
    }
  }, [receipt, hash, transactionSuccess, title, message, chain, onSuccess]);

  useEffect(() => {
    if (receipt?.error) {
      transactionError({
        error: receipt?.error,
        source: 'useWaitForTxAndConfirm',
      });
      onError?.(receipt?.error.message);
    }
  }, [transactionError, onError, receipt?.error]);

  useEffect(() => {
    if (isLoading) {
      transactionSubmitted({
        txHash: hash,
        title,
        message,
      });
    }
  }, [transactionSubmitted, title, message, hash, isLoading]);

  return { receipt, isLoading, isError: receipt?.error, error: receipt?.error };
}
