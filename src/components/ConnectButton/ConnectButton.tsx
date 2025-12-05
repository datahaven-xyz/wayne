'use client';

import { Box } from '@mantine/core';
import { useMounted } from '@mantine/hooks';
import { IconWallet } from '@tabler/icons-react';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useIdentity } from '@/hooks/chain/substrate/useIdentities';
import { useMaintenanceMode } from '@/state/maintenance/maintenance.hooks';
import { ellipsis } from '@/utils/address';

export const ConnectButton = ({
  showDesktopLayout = false,
}: {
  showDesktopLayout?: boolean;
}): JSX.Element => {
  const { address, isConnected, openConnect, openAccount } = useWallet();
  const identity = useIdentity(address);
  const isMounted = useMounted();
  const isMaintenanceMode = useMaintenanceMode();

  const connectWalletText = 'Connect';
  // Only show address after component is mounted to prevent hydration mismatch
  const buttonText =
    isMounted && address
      ? identity?.display || ellipsis(address, 5, 5)
      : connectWalletText;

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
      <ActionButton
        visibleFrom={showDesktopLayout ? undefined : 'sm'}
        w={180}
        h={42}
        data-testid={'connect-wallet-button'}
        leftSection={icon}
        onClick={openModal}
        disabled={!isMounted || isMaintenanceMode}
        loading={!isMounted}
      >
        {buttonText}
      </ActionButton>
    </Box>
  );
};
