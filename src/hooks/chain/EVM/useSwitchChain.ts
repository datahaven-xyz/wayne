import { useMutation, useQuery } from '@tanstack/react-query';
import { useSwitchChain as useSwitchChainWagmi } from 'wagmi';
import { useAppKitAccount, useAppKitNetwork } from '@/hooks/chain/EVM/common';
import {
  NOTIFICATION_COLORS,
  useDappNotifications,
} from '@/hooks/notifications/useNotifications';
import { useChainConfig } from '@/hooks/useChainConfig';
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

// ts-unused-exports:disable-next-line
export function useSwitchChain() {
  const { switchChainAsync } = useSwitchChainWagmi();
  const { switchNetwork: switchNetworkAppKit, chainId: currentChainId } =
    useAppKitNetwork();
  const { showNotification } = useDappNotifications();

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

        await switchNetworkAppKit(network);
        await switchChainAsync({ chainId: Number(network.id) });
      } catch (err) {
        const error = new Error('Failed to switch network', { cause: err });

        console.error(error);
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

export function useAutoSwitchChain(targetChainId: number) {
  const { isConnected } = useAppKitAccount();
  const { switchChain } = useSwitchChain();
  const { currentChainId } = useIsCorrectChain(targetChainId);
  const { key } = useChainConfig();

  const enabled =
    isConnected &&
    currentChainId !== undefined &&
    currentChainId.toString() !== targetChainId.toString();

  useQuery({
    queryKey: [
      'auto-switch-chain',
      currentChainId,
      targetChainId,
      isConnected,
      key,
    ],
    enabled,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: 30_000,
    queryFn: async () => {
      await switchChain({ targetChainId });

      return { switched: true } as const;
    },
  });
}
