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
import { type JSX, useCallback, useState } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { openCreateBucketModal } from '@/components/modals/CreateBucketModal';
import {
  useBucketCreateAccepted,
  useSetBucketCreateAccepted,
} from '@/state/bucketCreateInfo/bucketCreateInfo.hooks';

export const BucketCreateInfo = (): JSX.Element => {
  const [checked, setChecked] = useState(false);
  const isAccepted = useBucketCreateAccepted();
  const setIsAccepted = useSetBucketCreateAccepted();

  const handleAccept = useCallback(() => {
    if (checked) {
      setIsAccepted(true);
      openCreateBucketModal();
    }
  }, [setIsAccepted, checked]);

  return (
    <Stack gap="xl" mt="xl" align="center">
      <Card withBorder radius="lg" px="xl" py="lg" maw={880}>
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
          checked={checked}
          onChange={(e) => setChecked(e.currentTarget.checked)}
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
          <ActionButton onClick={() => handleAccept()} disabled={!checked}>
            Start
          </ActionButton>
        </Group>
      </Stack>
    </Stack>
  );
};
