import { Box } from '@mantine/core';
import { useMounted } from '@mantine/hooks';
import type { JSX } from 'react';
import { ActionCallButton } from '@/components/ActionCallButton';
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
      <ActionCallButton
        onClick={signIn}
        data-testid={'button-signin-msp'}
        disabled={disabled || !isMounted || !isConnected}
        isLoading={!isMounted || isSigning}
      >
        Sign in with MSP
      </ActionCallButton>
    </Box>
  );
};
