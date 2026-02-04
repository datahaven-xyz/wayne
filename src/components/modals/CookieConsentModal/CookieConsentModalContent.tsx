'use client';

import { Group, Stack, Text } from '@mantine/core';
import { useCallback } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { OffsiteLink } from '@/components/OffsiteLink';
import { TransparentButton } from '@/components/TransparentButton';
import { useCookiesAccepted } from '@/state/cookies';
import classes from '@/styles/common.module.css';

type Props = { close: () => void };

const text =
  'We use cookies to enhance your browsing experience, personalize content, and analyze our traffic. By clicking "Accept All Cookies", you agree to the storing of cookies on your device. For more information, please see our ';

const privacyPolicyLink = 'https://datahaven.xyz/privacy-policy';

export function CookieConsentModalContent({ close }: Props) {
  const { setCookieAccepted, setCookieRejected } = useCookiesAccepted();

  const handleAccept = useCallback(() => {
    setCookieAccepted();
    close();
  }, [setCookieAccepted, close]);

  const handleReject = useCallback(() => {
    setCookieRejected();
    close();
  }, [setCookieRejected, close]);

  return (
    <Stack gap="lg">
      <Group gap="xs">
        <Text>{text}</Text>
        <OffsiteLink
          url={privacyPolicyLink}
          label={'Privacy Policy'}
          size={'md'}
        />
      </Group>
      <Group mt="md" className={classes.ModalButtonsContainer}>
        <TransparentButton onClick={handleReject}>Reject</TransparentButton>
        <ActionButton onClick={handleAccept}>Accept All Cookies</ActionButton>
      </Group>
    </Stack>
  );
}
