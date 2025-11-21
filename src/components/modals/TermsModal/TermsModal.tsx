'use client';

import { Button, Group, ScrollArea, Stack, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { IconContract } from '@tabler/icons-react';
import { TermsText } from './TermsText';

export const termsModalId = 'termsModal';

type TermsInnerProps = Record<string, never>;

const title = (
  <>
    <Group align="center" gap="sm">
      <IconContract size={28} />
      <Text fw={700} fz="xl">
        Terms and Conditions
      </Text>
    </Group>
  </>
);

export const openTermsModal = () => {
  modals.openContextModal({
    modalKey: termsModalId,
    title,
    size: 'lg',
    radius: 'lg',
    withCloseButton: true,
    innerProps: {},
  });
};

type TermsModalContentProps = {
  close: () => void;
};

const TermsModalContent = ({ close }: TermsModalContentProps) => (
  <Stack gap="xl">
    <ScrollArea h={{ sm: 600, base: 450 }} pr="sm">
      <TermsText />
    </ScrollArea>

    <Button onClick={close} variant="default" ml="auto">
      Close
    </Button>
  </Stack>
);

export const TermsModal = ({
  context,
  id,
}: ContextModalProps<TermsInnerProps>) => (
  <TermsModalContent close={() => context.closeModal(id)} />
);
