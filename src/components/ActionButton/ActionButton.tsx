import {
  Button,
  type ButtonProps,
  Loader,
  Skeleton,
  Tooltip,
} from '@mantine/core';
import type { JSX, ReactNode, RefObject } from 'react';
import classes from './ActionButton.module.css';

export interface ActionButtonProps extends ButtonProps {
  type?: 'button' | 'submit' | 'reset';
  isReady?: boolean;
  isLoading?: boolean;
  tooltipLabel?: string;
  isTooltipDisabled?: boolean;
  children?: ReactNode;
  onClick?: () => void;
  ref?: RefObject<HTMLInputElement>;
}

export const ActionButton = ({
  type = 'button',
  isLoading,
  disabled,
  children,
  rightSection,
  tooltipLabel,
  isReady = true,
  isTooltipDisabled = true,
  onClick,
  className,
  ref,
  ...others
}: ActionButtonProps): JSX.Element => {
  if (!isReady) {
    return <Skeleton h={42} w={180} miw={others.miw} />;
  }

  const rs = isLoading ? (
    <Loader color={'gray.1'} size={20} type={'oval'} />
  ) : null;

  return (
    <Tooltip label={tooltipLabel} disabled={isTooltipDisabled} zIndex={1000}>
      <Button
        role="button"
        variant={isLoading || disabled ? 'light' : 'filled'}
        type={type}
        className={`${classes.button} ${className ?? ''}`}
        disabled={disabled}
        loading={isLoading}
        leftSection={rs}
        data-fetching={isLoading}
        onClick={onClick}
        {...ref}
        {...others}
      >
        {children}
      </Button>
    </Tooltip>
  );
};
