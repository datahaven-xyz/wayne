'use client';

import { Group, Stack, Text, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconFolderPlus } from '@tabler/icons-react';
import { zod4Resolver } from 'mantine-form-zod-resolver';
import { useEffect } from 'react';
import { z } from 'zod/v4';
import { ActionButton } from '@/components/ActionButton';
import { TransparentButton } from '@/components/TransparentButton';
import classes from '@/styles/common.module.css';

const schema = z.object({
  folderName: z
    .string()
    .min(2, 'Folder name is required')
    .regex(
      /^[A-Za-z0-9_-]+$/,
      'Only letters, numbers, underscores (_) and hyphens (-) are allowed',
    ),
});

const MAX_PATH_LENGTH = 512;
const MAX_BYTES_ERROR_MESSAGE = `This folder name is too long or it's nested too deeply. Please use a shorter name or move it to a higher-level folder. Maximum allowed path length is ${MAX_PATH_LENGTH} bytes.`;
const DELTA_BYTES = 4; // fot he minimal file name length

export type NewFolderInnerProps = {
  onSubmit?: (folderName: string) => void;
  currentLocation: string | undefined;
};

type Props = NewFolderInnerProps & { close: () => void };

export const NewFolderModalContent = ({
  onSubmit,
  close,
  currentLocation,
}: Props) => {
  const form = useForm<{ folderName: string }>({
    initialValues: { folderName: '' },
    validate: zod4Resolver(schema),
    validateInputOnChange: true,
  });

  useEffect(() => {
    const fullPath = `${currentLocation ?? ''}/${form.values.folderName.trim()}`;
    const byteLength = new TextEncoder().encode(fullPath).length;
    if (byteLength > MAX_PATH_LENGTH - DELTA_BYTES) {
      form.setFieldError('folderName', MAX_BYTES_ERROR_MESSAGE);
      return;
    }
  }, [currentLocation, form]);

  return (
    <form
      onSubmit={form.onSubmit(({ folderName }) => {
        onSubmit?.(folderName.trim());
        close();
      })}
    >
      <Stack gap="lg">
        <Text>Enter the name of the new folder.</Text>

        <TextInput
          {...form.getInputProps('folderName')}
          size="md"
          placeholder="my-fancy-folder"
          mb={{ sm: 16, base: 8 }}
        />

        <Group className={classes.ModalButtonsContainer}>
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
