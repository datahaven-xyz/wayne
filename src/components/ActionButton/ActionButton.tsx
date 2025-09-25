import {
  Box,
  Button,
  type ButtonProps,
  Loader,
  Skeleton,
  Tooltip,
} from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import type { JSX, ReactNode } from 'react';
import classes from './ActionButton.module.css';

export interface ActionButtonProps extends ButtonProps {
  type?: 'button' | 'submit' | 'reset';
  isReady?: boolean;
  isLoading?: boolean;
  tooltipLabel?: string;
  isTooltipDisabled?: boolean;
  withArrow?: boolean;
  children?: ReactNode;
  onClick?: () => void;
}

export const ActionButton = ({
  type = 'button',
  isLoading,
  disabled,
  children,
  rightSection,
  tooltipLabel,
  withArrow = false,
  isReady = true,
  isTooltipDisabled = true,
  onClick,
  className,
  ...others
}: ActionButtonProps): JSX.Element => {
  if (!isReady) {
    return <Skeleton h={42} w={180} miw={others.miw} />;
  }

  const rs = isLoading ? (
    <Loader color={'gray.1'} size={20} type={'oval'} />
  ) : (
    withArrow && (rightSection || <IconArrowRight size={20} stroke={1.5} />)
  );

  return (
    <Tooltip label={tooltipLabel} disabled={isTooltipDisabled} zIndex={1000}>
      <Box>
        <Button
          variant={isLoading || disabled ? 'light' : 'filled'}
          type={type}
          className={`${classes.button} ${className ?? ''}`}
          disabled={disabled}
          loading={isLoading}
          rightSection={rs}
          data-fetching={isLoading}
          onClick={onClick}
          {...others}
        >
          {children}
        </Button>
      </Box>
    </Tooltip>
  );
};
