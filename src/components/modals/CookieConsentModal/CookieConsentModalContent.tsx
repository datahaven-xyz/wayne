'use client';

import { Group, Stack, Text } from '@mantine/core';
import { useCallback } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { OffsiteLink } from '@/components/OffsiteLink';
import { TransparentButton } from '@/components/TransparentButton';
import { useCookiesAccepted } from '@/state/cookies';

type Props = { close: () => void };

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
      <Text mb="xs">
        {
          'We use cookies to enhance your browsing experience, personalize content, and analyze our traffic. By clicking "Accept All Cookies", you agree to the storing of cookies on your device. For more information, please see our '
        }
        <OffsiteLink
          url={'https://datahaven.xyz/privacy-policy'}
          label={'Privacy Policy'}
          size={'md'}
        />
      </Text>

      <Group justify="flex-end" mt="md" wrap="nowrap">
        <TransparentButton onClick={handleReject}>Reject</TransparentButton>
        https://github.com/datahaven-xyz/wayne/pull/216
        <ActionButton onClick={handleAccept}>Accept All Cookies</ActionButton>
      </Group>
    </Stack>
  );
}
