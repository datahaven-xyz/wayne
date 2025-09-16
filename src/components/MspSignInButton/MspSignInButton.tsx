'use client';

import { Box } from '@mantine/core';
// import { IconWallet } from '@tabler/icons-react';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { useMspAuth } from '@/hooks/msp/useMspAuth';
import { useIsMounted } from '@/hooks/useIsMounted';
import { useWallet } from '@/hooks/wallet/useWallet';

// TODO: Add Tooltip explaining MPS button sign in
export const MspSignInButton = (): JSX.Element => {
  const { isConnected } = useWallet();
  const isMounted = useIsMounted();
  const { signIn, isSigning } = useMspAuth();
  // const icon = <IconWallet size={20} stroke={1.5} />;

  return (
    <Box>
      {/* Mobile Icon - shown on small screens */}
      {/* <ActionIcon
        className={styles.mobileIcon}
        size="lg"
        title="Connect Wallet"
        onClick={sign}
        disabled={!isMounted || !isConnected}
      >
        {icon}
      </ActionIcon> */}

      {/* Desktop Button - shown on larger screens */}
      <ActionButton
        // className={styles.desktopButton}
        // w={180}
        // h={42}
        // leftSection={icon}
        withArrow={false}
        onClick={signIn}
        disabled={!isMounted || !isConnected}
        isLoading={!isMounted || isSigning}
      >
        Sign in with MSP
      </ActionButton>
    </Box>
  );
};
