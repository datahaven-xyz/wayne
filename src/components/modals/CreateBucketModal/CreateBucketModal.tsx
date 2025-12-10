'use client';

import { Group, ScrollArea, Text } from '@mantine/core';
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
    modal: createBucketModalId,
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
  <ScrollArea.Autosize mah="70vh" type="scroll">
    <CreateBucketModalContent
      {...innerProps}
      close={() => context.closeModal(id)}
    />
  </ScrollArea.Autosize>
);
