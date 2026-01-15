'use client';

import { Anchor, type AnchorProps, Box, Text } from '@mantine/core';
import { modals } from '@mantine/modals';
import { IconExternalLink } from '@tabler/icons-react';
import { type ReactNode, useMemo } from 'react';
import { CopyIcon } from '@/components/CopyIcon';
import classes from './OffsiteLink.module.css';

function isTrustedUrl(url: string): boolean {
  return ['https://apps.datahaven.xyz', 'https://testnet.dhscan.io'].some((u) =>
    new URL(url).hostname.endsWith(u),
  );
}

interface Props extends AnchorProps {
  label?: string;
  url: string;
  withConfirm?: boolean;
  tabIndex?: number;
  withIcon?: boolean;
  iconColor?: string;
  iconSize?: number;
  isWrapper?: boolean;
  children?: ReactNode;
  anchorColor?: string;
  copyable?: boolean;
}

export const OffsiteLink = ({
  label,
  url,
  size = 'sm',
  withIcon = true,
  anchorColor,
  iconColor,
  iconSize = 18,
  withConfirm,
  isWrapper = false,
  children,
  tabIndex = 0,
  copyable = false,
  ...others
}: Props) => {
  const withConfirmModal = useMemo(() => {
    return withConfirm ?? !isTrustedUrl(url);
  }, [url, withConfirm]);

  const onClick = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    event.preventDefault();
    modals.openConfirmModal({
      title: "You're Leaving the Tanssi Dapp",
      children: (
        <Text mb="xl">
          You are now leaving the DataHaven Network for an independent,
          third-party website that is not affiliated with DataHaven or Moonbeam
          Foundation.
        </Text>
      ),
      labels: {
        confirm: 'Continue to External Site',
        cancel: 'Cancel',
      },
      onConfirm: () => window.open(url, '_blank', 'noopener,noreferrer'),
    });
  };

  return (
    <Box component="span" className={classes.root}>
      <Anchor
        size={size}
        href={url}
        rel="noopener noreferrer"
        target="_blank"
        onClick={withConfirmModal ? onClick : undefined}
        tabIndex={tabIndex}
        c={anchorColor || 'blue.7'}
        {...others}
      >
        {isWrapper || label || url}
        {withIcon && (
          <IconExternalLink
            size={iconSize}
            color={iconColor}
            style={{
              marginLeft: '5px',
              transform: 'translateY(15%)',
            }}
          />
        )}
        {children}
      </Anchor>
      {copyable && <CopyIcon value={url} />}
    </Box>
  );
};
