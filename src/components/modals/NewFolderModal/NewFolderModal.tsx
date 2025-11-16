'use client';

import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { IconFolder } from '@tabler/icons-react';
import {
  type NewFolderInnerProps,
  NewFolderModalContent,
} from './NewFolderModalContent';

export const newFolderModalId = 'newFolderModal';

const title = (
  <>
    <Group align="center" gap="sm">
      <IconFolder size={28} />
      <Text fw={700} fz="xl">
        Create Folder
      </Text>
    </Group>
  </>
);

export const openNewFolderModal = ({
  onSubmit,
  currentLocation,
}: NewFolderInnerProps) => {
  modals.openContextModal({
    modalKey: newFolderModalId,
    title: title,
    size: 'lg',
    radius: 'lg',
    innerProps: { onSubmit, currentLocation },
  });
};

export const NewFolderModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps<NewFolderInnerProps>) => (
  <NewFolderModalContent {...innerProps} close={() => context.closeModal(id)} />
);
