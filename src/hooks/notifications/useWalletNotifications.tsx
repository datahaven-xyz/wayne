import { Text, useMantineTheme } from '@mantine/core';
import { useCallback, useMemo, useRef } from 'react';
import { OffsiteLink } from '@/components/OffsiteLink';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import {
  NOTIFICATION_COLORS,
  useDappNotifications,
} from '@/hooks/notifications/useNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';

interface SuccessParams {
  blockHash?: string;
  color?: string;
  message?: string;
  title?: string;
  txHash?: string;
  url?: string;
}
interface SubmittedParams {
  color?: string;
  message?: string;
  title?: string;
  txHash?: string;
  url?: string;
}
interface ErrorParams
  extends Partial<Pick<SuccessParams, 'txHash' | 'blockHash' | 'url'>> {
  error?: Error;
  action?: string;
  source?: string;
}

interface WalletNotifications {
  transactionSuccess: (params: SuccessParams) => void;
  transactionSubmitted: (params: SubmittedParams) => void;
  transactionError: (params: ErrorParams) => void;
}

export const useWalletNotifications = (): WalletNotifications => {
  const successSentRef = useRef<Record<string, boolean>>({});
  const submittedSentRef = useRef<Record<string, boolean>>({});
  const theme = useMantineTheme();
  const config = useChainConfig();
  const { showNotification } = useDappNotifications();
  const { walletInfo } = useWallet();

  const errorNotification = useCallback(
    ({
      title,
      message,
      txHash,
      blockHash,
      url,
    }: Partial<SuccessParams> & {
      title: string;
      message?: string;
    }) =>
      showNotification({
        title,
        message:
          txHash && blockHash
            ? getTransactionInfo({
                txHash,
                blockHash,
                message,
                url: url || config?.getTransactionUrl?.({ blockHash, txHash }),
              })
            : message,
        color: NOTIFICATION_COLORS.ERROR,
      }),
    [config, showNotification],
  );

  return useMemo(
    () => ({
      transactionSuccess: ({
        txHash,
        blockHash,
        message,
        title = 'Transaction successful',
        url,
      }) => {
        if (txHash && successSentRef.current[txHash]) return;
        if (txHash) successSentRef.current[txHash] = true;
        showNotification({
          title,
          message: getTransactionInfo({
            txHash,
            blockHash,
            message,
            color: theme.colors.blue[7],
            url:
              url ||
              (blockHash &&
                txHash &&
                config?.getTransactionUrl?.({ blockHash, txHash })),
          }),
          color: NOTIFICATION_COLORS.SUCCESS,
        });
      },
      transactionSubmitted: ({
        title = 'Transaction submitted',
        message = 'Waiting for transaction finalization...',
        txHash,
        url,
      }) => {
        if (txHash && submittedSentRef.current[txHash]) return;
        if (txHash) submittedSentRef.current[txHash] = true;
        showNotification({
          title,
          message: getTransactionInfo({
            message,
            color: theme.colors.yellow[7],
            url:
              url ||
              (txHash &&
                config?.getTransactionUrl?.({ blockHash: '', txHash })),
          }),
          color: NOTIFICATION_COLORS.SUBMITTED,
        });
      },

      transactionError: ({
        error,
        source = walletInfo?.name,
        ...txDetails
      }) => {
        console.error({ error, source: walletInfo?.name, ...txDetails });

        if (error?.message === 'Cancelled') {
          errorNotification({
            title: 'User rejected the request',
            message: `You rejected the request in your ${source} wallet.`,
            ...txDetails,
          });

          return;
        }

        if (error?.message.includes('balances.InsufficientBalance')) {
          errorNotification({
            title: 'Transaction failed',
            message:
              "You don't have enough balance to execute this transaction.",
            ...txDetails,
          });

          return;
        }

        errorNotification({
          title: 'Transaction failed',
          message: `${error?.message.split('.')[0]}.`,
        });
      },
    }),
    [config, errorNotification, showNotification, theme, walletInfo?.name],
  );
};

function getTransactionInfo({
  txHash,
  blockHash,
  message,
  color,
  url,
}: SuccessParams & {
  message?: string;
  url?: string;
}) {
  return (
    <>
      {message && (
        <Text span display="block" mt="xs" size="sm" c="dark.2">
          {message}
        </Text>
      )}
      {url ? (
        <OffsiteLink
          label="View transaction in explorer"
          c={color}
          url={url}
          withConfirm={false}
        />
      ) : (
        <>
          {txHash && (
            <Text
              span
              display="block"
              mt="xs"
              size="sm"
              style={{ wordBreak: 'break-all' }}
            >
              {`Transaction hash: ${txHash}`}
            </Text>
          )}
          {blockHash && (
            <Text
              span
              display="block"
              size="sm"
              style={{ wordBreak: 'break-all' }}
            >
              {`Block hash: ${blockHash}`}
            </Text>
          )}
        </>
      )}
    </>
  );
}
