import { Tooltip } from '@mantine/core';
import { type RefObject, useCallback, useMemo } from 'react';
import {
  ActionButton,
  type ActionButtonProps,
} from '@/components/ActionButton';
import { useIsCorrectChain } from '@/hooks/chain/EVM/useSwitchChain';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useChainConfig } from '@/hooks/useChainConfig';
import { useMaintenanceMode } from '@/state/maintenance/maintenance.hooks';

interface ActionCallButtonProps extends ActionButtonProps {
  tooltipError?: string;
  tooltipZIndex?: number;
  ref?: RefObject<HTMLInputElement>;
}

export const ActionCallButton = (props: ActionCallButtonProps) => {
  const {
    tooltipError,
    tooltipZIndex = 1000,
    onClick,
    isLoading,
    children,
    ref,
    ...restProps
  } = props;

  const { isConnected } = useWallet();
  const { name, id } = useChainConfig();
  const { isCorrectChain } = useIsCorrectChain(id);
  const isMaintenanceMode = useMaintenanceMode();

  const label = useMemo(() => {
    if (tooltipError) {
      return tooltipError;
    }

    if (isMaintenanceMode) {
      return 'Scheduled maintenance in progress. Transaction features are temporarily disabled.';
    }

    if (!isConnected) {
      return 'Not connected';
    }

    if (!isCorrectChain) {
      return `You are connected to the wrong network. Please connect to the ${name} network with ID ${id} in your wallet`;
    }
  }, [tooltipError, isMaintenanceMode, isConnected, isCorrectChain, name, id]);

  const disabled =
    props.disabled ||
    isMaintenanceMode ||
    Boolean(tooltipError) ||
    !isConnected;

  const handleClick = useCallback(async () => {
    // if (!isCorrectChain) {
    //   openChains();
    // } else {
    onClick?.();
    // }
  }, [onClick]);

  return (
    <Tooltip label={label} zIndex={tooltipZIndex} disabled={!label}>
      <ActionButton
        {...restProps}
        disabled={disabled}
        isLoading={isLoading}
        onClick={handleClick}
        {...ref}
      >
        {!isCorrectChain ? 'Switch Network' : children}
      </ActionButton>
    </Tooltip>
  );
};
