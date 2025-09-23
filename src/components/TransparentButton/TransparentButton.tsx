import { Button, type ButtonProps } from '@mantine/core';
import type { JSX } from 'react';
import classes from './TransparentButton.module.css';

export interface TransparentButtonProps
  extends Exclude<ButtonProps, 'variant'> {
  onClick?: () => void;
}

export const TransparentButton = ({
  onClick,
  children,
  ...others
}: TransparentButtonProps): JSX.Element => {
  return (
    <Button
      variant="transparent"
      type="reset"
      onClick={onClick}
      className={`${classes.button}`}
      {...others}
    >
      {children}
    </Button>
  );
};
