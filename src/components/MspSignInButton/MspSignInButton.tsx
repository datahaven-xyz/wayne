'use client';

import { Box } from '@mantine/core';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useMspAuth } from '@/hooks/dataHaven/msp/useMspAuth';
import { useIsMounted } from '@/hooks/useIsMounted';

type Props = {
  disabled?: boolean;
  onSuccess?: () => void;
};

export const MspSignInButton = ({
  disabled,
  onSuccess,
}: Props): JSX.Element => {
  const { isConnected } = useWallet();
  const isMounted = useIsMounted();
  const { signIn, isSigning } = useMspAuth({ onSuccess });

  return (
    <Box>
      <ActionButton
        onClick={signIn}
        data-testid={'button-signin-msp'}
        disabled={disabled || !isMounted || !isConnected}
        isLoading={!isMounted || isSigning}
      >
        Sign in with MSP
      </ActionButton>
    </Box>
  );
};
