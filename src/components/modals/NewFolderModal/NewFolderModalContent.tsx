'use client';

import { Group, Stack, Text, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconFolderPlus } from '@tabler/icons-react';
import { zod4Resolver } from 'mantine-form-zod-resolver';
import { z } from 'zod/v4';
import { ActionButton } from '@/components/ActionButton';
import { TransparentButton } from '@/components/TransparentButton';

const schema = z.object({
  folderName: z
    .string()
    .min(2, 'Folder name is required')
    .regex(
      /^[A-Za-z0-9_-]+$/,
      'Only letters, numbers, underscores (_) and hyphens (-) are allowed',
    ),
});

export type NewFolderInnerProps = {
  onSubmit?: (folderName: string) => void;
};

type Props = NewFolderInnerProps & { close: () => void };

export const NewFolderModalContent = ({ onSubmit, close }: Props) => {
  const form = useForm<{ folderName: string }>({
    initialValues: { folderName: '' },
    validate: zod4Resolver(schema),
    validateInputOnChange: true,
  });

  return (
    <form
      onSubmit={form.onSubmit(({ folderName }) => {
        const trimmed = folderName.trim();
        onSubmit?.(trimmed);
        close();
      })}
    >
      <Stack gap="lg">
        <Text>Enter the name of the new folder.</Text>

        <TextInput
          {...form.getInputProps('folderName')}
          size="md"
          placeholder="my-fancy-folder"
          mb={32}
        />

        <Group justify="end" mt="md">
          <TransparentButton onClick={close}>cancel</TransparentButton>
          <ActionButton
            type="submit"
            disabled={!form.values.folderName || !!form.errors.folderName}
            leftSection={<IconFolderPlus size={20} stroke={1.5} />}
          >
            CREATE FOLDER
          </ActionButton>
        </Group>
      </Stack>
    </form>
  );
};
