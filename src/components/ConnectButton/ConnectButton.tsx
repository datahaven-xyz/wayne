'use client';

import { ActionButton } from '@/components/ActionButton';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { ellipsis } from '@/utils/address';
import { useAppKit, useAppKitAccount } from '@reown/appkit/react';
import type { JSX } from 'react';

export const ConnectButton = (): JSX.Element => {
  const { address, isConnected, status } = useAppKitAccount();
  const { open } = useAppKit();

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ ConnectButton.tsx:13 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* status = ');
  console.log(status);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ ConnectButton.tsx:21 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* isConnected = ');
  console.log(isConnected);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  const { xs } = useMediaQuery();
  const isSmallerThanXS = xs === false;

  const connectWalletText = isSmallerThanXS ? 'Connect' : 'Connect Wallet';
  const buttonText = address
    ? ellipsis(address, isSmallerThanXS ? 3 : 5, isSmallerThanXS ? 0 : 5)
    : connectWalletText;

  const openModal = isConnected
    ? open
    : () =>
        open({
          view: 'Account',
        });

  return (
    <ActionButton withArrow={false} onClick={openModal}>
      {buttonText}
    </ActionButton>
  );
};
