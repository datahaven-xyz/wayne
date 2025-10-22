import { Box, Tooltip } from '@mantine/core';
import { useCallback, useMemo } from 'react';
import {
  ActionButton,
  type ActionButtonProps,
} from '@/components/ActionButton';
import {
  useIsCorrectChain,
  useSwitchChain,
} from '@/hooks/chain/EVM/useSwitchChain';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useChainConfig } from '@/hooks/useChainConfig';

interface ActionCallButtonProps extends ActionButtonProps {
  tooltipError?: string;
  tooltipZIndex?: number;
}

export const ActionCallButton = (props: ActionCallButtonProps) => {
  const {
    tooltipError,
    tooltipZIndex = 1000,
    onClick,
    isLoading,
    children,
    ...restProps
  } = props;

  const { isConnected } = useWallet();
  const { name, id } = useChainConfig();
  const { isCorrectChain } = useIsCorrectChain(id);
  const { switchChain } = useSwitchChain();

  const label = useMemo(() => {
    if (tooltipError) {
      return tooltipError;
    }

    if (!isConnected) {
      return 'Not connected';
    }

    if (!isCorrectChain) {
      return `You are connected to the wrong network. Please connect to the ${name} network with ID ${id} in your wallet`;
    }
  }, [tooltipError, isConnected, isCorrectChain, name, id]);

  const disabled = props.disabled || Boolean(tooltipError) || !isConnected;

  const handleClick = useCallback(async () => {
    if (!isCorrectChain) {
      await switchChain({ targetChainId: id });
    }
    onClick?.();
  }, [isCorrectChain, switchChain, onClick, id]);

  return (
    <Tooltip label={label} zIndex={tooltipZIndex} disabled={!label}>
      <Box>
        <ActionButton
          {...restProps}
          disabled={disabled}
          isLoading={isLoading}
          onClick={handleClick}
        >
          {!isCorrectChain ? 'Switch Network' : children}
        </ActionButton>
      </Box>
    </Tooltip>
  );
};
