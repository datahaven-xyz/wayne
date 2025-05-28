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
import { IconLink } from '@tabler/icons-react';
import { useState } from 'react';

interface Props {
  opened: boolean;
  onClose: () => void;
}

export function VaultShareModal({ opened, onClose }: Props): JSX.Element {
  const [mode, setMode] = useState<'view' | 'upload'>('view');
  const [storageValue, setStorageValue] = useState<number | ''>('');
  const [expiryDate, setExpiryDate] = useState<string | null>(null);
  const [password, setPassword] = useState('');

  return (
    <Modal
      opened={false}
      onClose={onClose}
      withCloseButton={false}
      centered
      size="lg"
      radius="lg"
      padding="xl"
    >
      <Group align="center" gap="sm" mb="xs">
        <IconLink size={24} />
        <Text fw={700} fz="lg">
          Share bucket
        </Text>
      </Group>
      <Text c="dimmed" mb="lg">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a erat id
        est porttitor convallis.
      </Text>

      <Radio.Group
        value={mode}
        onChange={(value) => setMode(value as 'view' | 'upload')}
        mb="xl"
      >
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
        {mode === 'upload' && (
          <Group align="flex-start" gap="md" wrap="nowrap">
            <Box w={220}>
              <Text fw={600} fz="md" mb={2}>
                Storage Allowance
              </Text>
              <Text c="dimmed" fz="sm">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </Text>
            </Box>
            <NumberInput
              value={storageValue}
              onChange={(value) => setStorageValue(value)}
              placeholder="0"
              min={0}
              rightSection={
                <Text mr={'xs'} c="dimmed">
                  MB
                </Text>
              }
              w={180}
            />
          </Group>
        )}

        <Group align="flex-start" gap="md" wrap="nowrap">
          <Box w={220}>
            <Text fw={600} fz="md" mb={2}>
              Expiry Date
            </Text>
            <Text c="dimmed" fz="sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </Text>
          </Box>
          <Box>
            <DatePickerInput
              value={expiryDate}
              onChange={(value) => setExpiryDate(value ?? null)}
              placeholder="Pick a date"
              w={180}
            />
          </Box>
        </Group>

        <Group align="flex-start" gap="md" wrap="nowrap">
          <Box w={220}>
            <Text fw={600} fz="md" mb={2}>
              Password
            </Text>
            <Text c="dimmed" fz="sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </Text>
          </Box>
          <PasswordInput
            value={password}
            onChange={(event) => setPassword(event.currentTarget.value)}
            placeholder="Password"
            w={180}
          />
        </Group>
      </Stack>

      <Group justify="flex-end" mt="xl" gap="sm">
        <Button variant="subtle" color="dark" onClick={onClose} tt="lowercase">
          cancel
        </Button>
        <ActionButton>Generate link</ActionButton>
      </Group>
    </Modal>
  );
}
