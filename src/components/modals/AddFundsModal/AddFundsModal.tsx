'use client';

import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { IconCashBanknote } from '@tabler/icons-react';
import {
  type AddFundsInnerProps,
  AddFundsModalContent,
} from './AddFundsModalContent';

export const addFundsModalId = 'addFundsModal';

const title = (
  <>
    <Group align="center" gap="sm">
      <IconCashBanknote size={28} />
      <Text fw={700} fz="xl">
        Add Funds
      </Text>
    </Group>
  </>
);

// ts-unused-exports:disable-next-line
export const openAddFundsModal = ({
  tokenSymbol,
  defaultAmount = '0.00',
  usdPerToken = 1,
  onTransfer,
}: AddFundsInnerProps) => {
  modals.openContextModal({
    modalKey: addFundsModalId,
    title: title,
    size: 'lg',
    radius: 'lg',
    innerProps: { tokenSymbol, defaultAmount, usdPerToken, onTransfer },
  });
};

export const AddFundsModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps<AddFundsInnerProps>) => (
  <AddFundsModalContent {...innerProps} close={() => context.closeModal(id)} />
);
