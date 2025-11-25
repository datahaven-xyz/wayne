'use client';

import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { IconCookie } from '@tabler/icons-react';
import { CookieConsentModalContent } from './CookieConsentModalContent';

export const cookieConsentModalId = 'cookieConsentModal';

const title = (
  <>
    <Group align="center" gap="sm">
      <IconCookie size={28} />
      <Text fw={700} fz="xl">
        Cookie Consent
      </Text>
    </Group>
  </>
);

export const openCookieConsentModal = () => {
  modals.openContextModal({
    modal: cookieConsentModalId,
    title,
    size: 'md',
    radius: 'lg',
    withCloseButton: false,
    closeOnClickOutside: false,
    closeOnEscape: false,
    innerProps: {},
  });
};

export const CookieConsentModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps) => (
  <CookieConsentModalContent
    {...innerProps}
    close={() => context.closeModal(id)}
  />
);
