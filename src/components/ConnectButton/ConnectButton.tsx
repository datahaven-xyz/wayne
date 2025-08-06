'use client';

import { ActionIcon, Box } from '@mantine/core';
import { useAppKit, useAppKitAccount } from '@reown/appkit/react';
import { IconWallet } from '@tabler/icons-react';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { useIsMounted } from '@/hooks/useIsMounted';
import { ellipsis } from '@/utils/address';
import styles from './ConnectButton.module.css';

export const ConnectButton = (): JSX.Element => {
  const { address, isConnected } = useAppKitAccount();
  const { open } = useAppKit();
  const isMounted = useIsMounted();

  const connectWalletText = 'Connect';
  const buttonText = address ? ellipsis(address, 5, 5) : connectWalletText;

  const openModal = () => {
    if (isConnected) {
      open({ view: 'Account' });
    } else {
      open({ view: 'Connect' });
    }
  };

  const icon = <IconWallet size={20} stroke={1.5} />;

  return (
    <Box>
      {/* Mobile Icon - shown on small screens */}
      <ActionIcon
        className={styles.mobileIcon}
        size="lg"
        title="Connect Wallet"
        onClick={openModal}
      >
        {icon}
      </ActionIcon>

      {/* Desktop Button - shown on larger screens */}
      <ActionButton
        className={styles.desktopButton}
        w={180}
        h={42}
        leftSection={icon}
        withArrow={false}
        onClick={openModal}
        disabled={!isMounted}
        loading={!isMounted}
      >
        {buttonText}
      </ActionButton>
    </Box>
  );
};
