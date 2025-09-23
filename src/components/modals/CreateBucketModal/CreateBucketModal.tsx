'use client';

import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { IconBucket } from '@tabler/icons-react';
import {
  type AddFundsInnerProps,
  CreateBucketModalContent,
} from './CreateBucketModalContent';

export const createBucketModalId = 'createBucketModal';

const title = (
  <>
    <Group align="center" gap="sm">
      <IconBucket size={28} />
      <Text fw={700} fz="xl">
        Create Bucket
      </Text>
    </Group>
  </>
);

export const openCreateBucketModal = ({
  tokenSymbol,
  defaultAmount = '0.00',
  usdPerToken = 1,
  onTransfer,
}: AddFundsInnerProps) => {
  modals.openContextModal({
    modal: createBucketModalId,
    title: title,
    size: 'lg',
    radius: 'lg',
    innerProps: { tokenSymbol, defaultAmount, usdPerToken, onTransfer },
  });
};

export const CreateBucketModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps<AddFundsInnerProps>) => (
  <CreateBucketModalContent
    {...innerProps}
    close={() => context.closeModal(id)}
  />
);
