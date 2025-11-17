'use client';

import { ActionIcon, Box } from '@mantine/core';
import { IconWallet } from '@tabler/icons-react';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useIsMounted } from '@/hooks/useIsMounted';
import { ellipsis } from '@/utils/address';

export const ConnectButton = ({
  showDesktopLayout = false,
}: {
  showDesktopLayout?: boolean;
}): JSX.Element => {
  const { address, isConnected, openConnect, openAccount } = useWallet();
  const isMounted = useIsMounted();

  const connectWalletText = 'Connect';
  const buttonText = address ? ellipsis(address, 5, 5) : connectWalletText;

  const openModal = () => {
    if (isConnected) {
      openAccount();
    } else {
      openConnect();
    }
  };

  const icon = <IconWallet size={20} stroke={1.5} />;

  return (
    <Box>
      {/* Mobile Icon - shown on small screens */}
      <ActionIcon
        size="lg"
        title="Connect Wallet"
        onClick={openModal}
        display={showDesktopLayout ? 'none' : 'block'}
        hiddenFrom="sm"
      >
        {icon}
      </ActionIcon>

      {/* Desktop Button - shown on larger screens */}
      <ActionButton
        visibleFrom={showDesktopLayout ? undefined : 'sm'}
        w={180}
        h={42}
        data-testid={'connect-wallet-button'}
        leftSection={icon}
        onClick={openModal}
        disabled={!isMounted}
        loading={!isMounted}
      >
        {buttonText}
      </ActionButton>
    </Box>
  );
};
