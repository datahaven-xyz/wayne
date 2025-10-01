import { Box, Tooltip } from '@mantine/core';
import { useMemo } from 'react';
import {
  ActionButton,
  type ActionButtonProps,
} from '@/components/ActionButton';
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
    ...restProps
  } = props;

  const { isConnected, chainId: accChainId } = useWallet();
  const { name, id } = useChainConfig();
  const isWrongChain = id !== accChainId;

  const label = useMemo(() => {
    if (tooltipError) {
      return tooltipError;
    }

    if (!isConnected) {
      return 'Not connected';
    }

    if (isWrongChain) {
      return `You are connected to the wrong network. Please connect to the ${name} network in your wallet`;
    }
  }, [tooltipError, isConnected, isWrongChain, name]);

  const disabled = props.disabled || Boolean(tooltipError) || !isConnected;

  return (
    <Tooltip label={label} zIndex={tooltipZIndex} disabled={!label}>
      <Box>
        <ActionButton
          {...restProps}
          disabled={disabled || isLoading}
          isLoading={isLoading}
          onClick={onClick}
        />
      </Box>
    </Tooltip>
  );
};
