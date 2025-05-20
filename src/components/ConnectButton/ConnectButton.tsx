'use client';

import { ActionButton } from '@/components/ActionButton';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { ellipsis } from '@/utils/address';
import { useAppKit, useAppKitAccount } from '@reown/appkit/react';
import { IconWallet } from '@tabler/icons-react';
import type { JSX } from 'react';

export const ConnectButton = (): JSX.Element => {
  const { address, isConnected, status } = useAppKitAccount();
  const { open } = useAppKit();

  const { xs } = useMediaQuery();
  const isSmallerThanXS = xs === false;

  const connectWalletText = isSmallerThanXS ? 'Connect' : 'Connect Wallet';
  const buttonText = address
    ? ellipsis(address, isSmallerThanXS ? 3 : 5, isSmallerThanXS ? 0 : 5)
    : connectWalletText;

  const openModal = () => {
    if (isConnected) {
      open({ view: 'Account' });
    } else {
      open({ view: 'Connect' });
    }
  };

  return (
    <ActionButton
      leftSection={<IconWallet size={20} stroke={1.5} />}
      withArrow={false}
      onClick={openModal}
    >
      {buttonText}
    </ActionButton>
  );
};
