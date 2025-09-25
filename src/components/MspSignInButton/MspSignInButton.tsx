'use client';

import { Box } from '@mantine/core';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useMspAuth } from '@/hooks/dataHaven/msp/useMspAuth';
import { useIsMounted } from '@/hooks/useIsMounted';

// TODO: Add Tooltip explaining MPS button sign in
export const MspSignInButton = (): JSX.Element => {
  const { isConnected } = useWallet();
  const isMounted = useIsMounted();
  const { signIn, isSigning } = useMspAuth();

  return (
    <Box>
      <ActionButton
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
