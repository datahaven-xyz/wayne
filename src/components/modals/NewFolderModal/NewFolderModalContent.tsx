'use client';

import { Group, Stack, Text, TextInput } from '@mantine/core';
import type { Bucket } from '@storagehub-sdk/msp-client';
import { IconFolderPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { TransparentButton } from '@/components/TransparentButton';

export type NewFolderInnerProps = {
  onSubmit?: (folderName: string) => void;
  bucket: Bucket | undefined;
  path: string;
};

type Props = NewFolderInnerProps & { close: () => void };

export const NewFolderModalContent = ({
  onSubmit,
  close,
  bucket,
  path,
}: Props) => {
  const [folderName, setFolderName] = useState<string>('');

  return (
    <Stack gap="lg">
      <Text>Enter the name of the new folder.</Text>

      <TextInput
        size="md"
        placeholder="my-fancy-folder"
        mb={32}
        value={folderName}
        onChange={(e) => setFolderName(e.currentTarget.value)}
      />

      <Group justify="end" mt="md">
        <TransparentButton onClick={close}>cancel</TransparentButton>
        <ActionButton
          onClick={() => {
            onSubmit?.(folderName);
            close();
          }}
          disabled={!folderName}
          leftSection={<IconFolderPlus size={20} stroke={1.5} />}
        >
          CREATE FOLDER
        </ActionButton>
      </Group>
    </Stack>
  );
};
