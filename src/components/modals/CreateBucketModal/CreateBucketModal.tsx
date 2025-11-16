'use client';

import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { IconBucket } from '@tabler/icons-react';
import { CreateBucketModalContent } from './CreateBucketModalContent';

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

export const openCreateBucketModal = () => {
  modals.openContextModal({
    modalKey: createBucketModalId,
    title: title,
    size: 'lg',
    radius: 'lg',
    innerProps: {},
  });
};

export const CreateBucketModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps) => (
  <CreateBucketModalContent
    {...innerProps}
    close={() => context.closeModal(id)}
  />
);
