import {
  Anchor,
  Card,
  Checkbox,
  Group,
  List,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { type JSX, useState } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { Logo } from '@/components/Logo';
import { openCreateBucketModal } from '@/components/modals/CreateBucketModal';

export const BucketCreateInfo = (): JSX.Element => {
  const [isAccepted, setIsAccepted] = useState<boolean>(true);

  return (
    <Stack gap="xl" align="center">
      <Stack gap="xs" align="center">
        <Logo />
        <Title order={2}>Auto Drive</Title>
      </Stack>

      <Card
        withBorder
        radius="lg"
        px="xl"
        py="lg"
        style={{
          backgroundColor: 'var(--mantine-color-red-0)',
          borderColor: 'var(--mantine-color-red-5)',
        }}
        maw={880}
      >
        <Stack gap="md">
          <Title order={4}>Please, note:</Title>
          <List spacing="sm" withPadding>
            <List.Item>
              Uploaded content will be visible and searchable by everyone
            </List.Item>
            <List.Item>Anyone can download your files</List.Item>
            <List.Item>
              Files are stored on Autonomy's network so they can't be deleted by
              anyone
            </List.Item>
            <List.Item>Storage is permanent and irreversible</List.Item>
            <List.Item>
              Encryption is available but the encrypted file will be public
            </List.Item>
          </List>
        </Stack>
      </Card>

      <Stack gap="md" align="center">
        <Checkbox
          checked={isAccepted}
          onChange={(e) => setIsAccepted(e.currentTarget.checked)}
          label={
            <Text>
              I have read and I accept the{' '}
              <Anchor href="#" target="_blank" rel="noreferrer">
                terms and conditions
              </Anchor>
            </Text>
          }
        />
        <Group justify="center">
          <ActionButton
            onClick={() => openCreateBucketModal()}
            disabled={!isAccepted}
          >
            Start
          </ActionButton>
        </Group>
      </Stack>
    </Stack>
  );
};
