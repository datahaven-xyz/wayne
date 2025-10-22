import { useMutation } from '@tanstack/react-query';
import { useSwitchChain as useSwitchChainWagmi } from 'wagmi';
import { useAppKitNetwork } from '@/hooks/chain/EVM/common';
import {
  NOTIFICATION_COLORS,
  useDappNotifications,
} from '@/hooks/notifications/useNotifications';
import { getAppKitNetworkByChainId } from '@/utils/getAppKitNetworkByChainId';

export function useIsCorrectChain(targetChainId: number | string | undefined) {
  const { chainId: currentChainId } = useAppKitNetwork();
  const isCorrectChain =
    currentChainId?.toString() === targetChainId?.toString();

  return {
    currentChainId,
    isCorrectChain,
  };
}

export function useSwitchChain() {
  const { showNotification } = useDappNotifications();
  const { switchChainAsync } = useSwitchChainWagmi();
  const { switchNetwork: switchNetworkAppKit, chainId: currentChainId } =
    useAppKitNetwork();

  const { mutateAsync: switchChain } = useMutation({
    mutationKey: ['switch-chain'],
    mutationFn: async ({ targetChainId }: { targetChainId: number }) => {
      try {
        if (
          !targetChainId ||
          currentChainId?.toString() === targetChainId.toString()
        ) {
          return;
        }

        const network = getAppKitNetworkByChainId(targetChainId);

        if (!network) {
          throw new Error(`Unsupported chainId: ${targetChainId}`);
        }

        await Promise.all([
          switchNetworkAppKit(network),
          switchChainAsync({ chainId: Number(network.id) }),
        ]);
      } catch (err) {
        const error = new Error('Failed to switch network', { cause: err });

        showNotification({
          title: 'Failed to switch network',
          message: error.message,
          color: NOTIFICATION_COLORS.ERROR,
        });
        throw error;
      }
    },
  });

  return {
    switchChain,
  };
}
