import { ActionButton } from '@/components/ActionButton';
import {
  Box,
  Button,
  Group,
  Modal,
  NumberInput,
  PasswordInput,
  Radio,
  Stack,
  Text,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { useForm } from '@mantine/form';
import { IconLink } from '@tabler/icons-react';
import { zod4Resolver } from 'mantine-form-zod-resolver';
import type { JSX } from 'react';
import { z } from 'zod/v4';

interface Props {
  opened: boolean;
  onClose: () => void;
}

const inputWidth = 250;
const contributorLinkDescription =
  'Share this link to allow others to add files, create folders, and rename items within your vault.';
const readOnlyLinkDescription =
  'This link provides view-only access to the contents of your vault, including all files and folders.';

const shareSchema = z
  .object({
    mode: z.enum(['view', 'upload']),
    storageValue: z.number().min(0),
    expiryDate: z.string().nullable(),
    password: z.string().min(8, 'Password must be at least 8 characters'),
  })
  .refine(
    ({ expiryDate }) => {
      return (
        !!expiryDate && new Date(expiryDate).getTime() > new Date().getTime()
      );
    },
    {
      path: ['expiryDate'],
      message: 'Expiry date is required and must be in the future',
    },
  );

type ShareFormValues = z.infer<typeof shareSchema>;

export function VaultShareModal({ opened, onClose }: Props): JSX.Element {
  const form = useForm<ShareFormValues>({
    initialValues: {
      mode: 'view',
      storageValue: 100,
      expiryDate: null,
      password: '',
    },
    validate: zod4Resolver(shareSchema),
  });

  const description =
    form.getInputProps('mode').value === 'upload'
      ? contributorLinkDescription
      : readOnlyLinkDescription;

  const handleSubmit = (values: ShareFormValues) => {
    console.log(values);
    // Handle form submission
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      withCloseButton={false}
      centered
      size="lg"
      radius="lg"
      padding="xl"
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Group align="center" gap="sm" mb="xs">
          <IconLink size={24} />
          <Text fw={700} fz="lg">
            Share bucket
          </Text>
        </Group>
        <Text c="dimmed" mb="lg">
          {description}
        </Text>

        <Radio.Group {...form.getInputProps('mode')} mb="xl">
          <Stack gap="xs">
            <Radio
              value="view"
              label={
                <Text fw={500} fz="md">
                  View
                </Text>
              }
            />
            <Radio
              value="upload"
              label={
                <Text fw={500} fz="md">
                  View and Upload
                </Text>
              }
            />
          </Stack>
        </Radio.Group>

        <Stack gap="lg">
          {form.values.mode === 'upload' && (
            <Group align="flex-start" gap="md" wrap="nowrap">
              <Box w={220}>
                <Text fw={600} fz="md" mb={2}>
                  Storage Allowance
                </Text>
                <Text c="dimmed" fz="sm">
                  Set a storage limit (in megabytes) for uploads by users with
                  this link.
                </Text>
              </Box>
              <NumberInput
                {...form.getInputProps('storageValue')}
                placeholder="0"
                min={0}
                rightSection={
                  <Text mr={'xs'} c="dimmed">
                    MB
                  </Text>
                }
                maw={inputWidth}
                w={'100%'}
              />
            </Group>
          )}

          <Group align="flex-start" gap="md" wrap="nowrap">
            <Box w={220}>
              <Text fw={600} fz="md" mb={2}>
                Expiry Date
              </Text>
              <Text c="dimmed" fz="sm">
                Set an optional expiration date for this link.
              </Text>
            </Box>
            <Box maw={inputWidth} w={'100%'}>
              <DatePickerInput
                {...form.getInputProps('expiryDate')}
                required
                placeholder="Pick a date"
                w={'100%'}
              />
            </Box>
          </Group>

          <Group align="flex-start" gap="md" wrap="nowrap">
            <Box w={220}>
              <Text fw={600} fz="md" mb={2}>
                Password
              </Text>
              <Text c="dimmed" fz="sm">
                Set a password to protect your shared vault. This password will
                be required to access the vault.
              </Text>
            </Box>
            <PasswordInput
              {...form.getInputProps('password')}
              placeholder="Password"
              maw={inputWidth}
              w={'100%'}
            />
          </Group>
        </Stack>

        <Group justify="flex-end" mt="xl" gap="sm">
          <Button
            variant="subtle"
            color="dark"
            onClick={onClose}
            tt="lowercase"
          >
            cancel
          </Button>
          <ActionButton type="submit">Generate link</ActionButton>
        </Group>
      </form>
    </Modal>
  );
}
