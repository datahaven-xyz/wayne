import { Box } from '@mantine/core';
import { useMounted } from '@mantine/hooks';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useMspAuth } from '@/hooks/dataHaven/msp/useMspAuth';

type Props = {
  disabled?: boolean;
  onSuccess?: () => void;
};

export const MspSignInButton = ({
  disabled,
  onSuccess,
}: Props): JSX.Element => {
  const { isConnected } = useWallet();
  const isMounted = useMounted();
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
