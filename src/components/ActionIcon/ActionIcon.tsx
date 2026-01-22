import {
  Loader,
  ActionIcon as MantineActionIcon,
  type ActionIconProps as MantineActionIconProps,
  Skeleton,
  Tooltip,
} from '@mantine/core';
import type { JSX, ReactNode, RefObject } from 'react';
import classes from './ActionIcon.module.css';

export interface ActionIconProps extends MantineActionIconProps {
  type?: 'button' | 'submit' | 'reset';
  isReady?: boolean;
  isLoading?: boolean;
  tooltipLabel?: string;
  isTooltipDisabled?: boolean;
  children?: ReactNode;
  onClick?: () => void;
  ref?: RefObject<HTMLButtonElement>;
}

export const ActionIcon = ({
  type = 'button',
  isLoading,
  disabled,
  children,
  tooltipLabel,
  isReady = true,
  isTooltipDisabled = !tooltipLabel,
  onClick,
  className,
  ref,
  size = 'lg',
  ...others
}: ActionIconProps): JSX.Element => {
  if (!isReady) {
    return <Skeleton h={34} w={34} radius="sm" />;
  }

  return (
    <Tooltip label={tooltipLabel} disabled={isTooltipDisabled} zIndex={1000}>
      <MantineActionIcon
        role="button"
        variant={isLoading || disabled ? 'light' : 'filled'}
        type={type}
        className={`${classes.actionIcon} ${className ?? ''}`}
        disabled={disabled || isLoading}
        data-fetching={isLoading}
        onClick={onClick}
        size={size}
        ref={ref}
        {...others}
      >
        {isLoading ? <Loader color="gray.1" size={16} type="oval" /> : children}
      </MantineActionIcon>
    </Tooltip>
  );
};
