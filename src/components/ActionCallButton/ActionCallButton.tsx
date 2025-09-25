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
  checkChain?: boolean;
}

export const ActionCallButton = (props: ActionCallButtonProps) => {
  const {
    checkChain: checkMoonChain = false,
    tooltipError,
    tooltipZIndex,
    ...restProps
  } = props;

  const { isConnected, chainId: accChainId } = useWallet();
  const { name, id } = useChainConfig();
  const isWrongChain = id !== accChainId;

  const label = useMemo(() => {
    if (tooltipError) {
      return tooltipError;
    }

    if (!checkMoonChain) {
      return;
    }

    if (!isConnected) {
      return 'Not connected';
    }

    if (isWrongChain) {
      return `You are connected to the wrong network. Please connect to the ${name} network in your wallet`;
    }
  }, [tooltipError, isConnected, isWrongChain, checkMoonChain, name]);

  const disabled = !isConnected || isWrongChain || !!tooltipError;

  return (
    <Tooltip disabled={!disabled} label={label} zIndex={tooltipZIndex}>
      <Box>
        <ActionButton {...restProps} disabled={disabled || props.disabled} />
      </Box>
    </Tooltip>
  );
};
