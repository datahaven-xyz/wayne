'use client';

import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { IconInfoCircle } from '@tabler/icons-react';
import { AutoChargeInfoModalContent } from './AutoChargeInfoModalContent';

export const autoChargeInfoModalId = 'AutoChargeInfoModal';

const title = (
  <>
    <Group align="center" gap="sm">
      <IconInfoCircle size={28} />
      <Text fw={700} fz="xl">
        Important: How Storage Fees Work
      </Text>
    </Group>
  </>
);

export const openAutoChargeInfoModal = () => {
  modals.openContextModal({
    modal: autoChargeInfoModalId,
    title: title,
    size: 'lg',
    radius: 'lg',
    innerProps: {},
  });
};

export const AutoChargeInfoModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps) => (
  <AutoChargeInfoModalContent
    {...innerProps}
    close={() => context.closeModal(id)}
  />
);
