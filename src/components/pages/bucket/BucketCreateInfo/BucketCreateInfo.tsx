import { Anchor, Checkbox, Group, Stack, Text } from '@mantine/core';
import { type JSX, useCallback, useState } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { openCreateBucketModal } from '@/components/modals/CreateBucketModal';
import { openTermsModal } from '@/components/modals/TermsModal/TermsModal';
import { StoragePublicNotes } from '@/components/pages/bucket/components/StoragePublicNotes';
import { useSetBucketCreateAccepted } from '@/state/bucketCreateInfo/bucketCreateInfo.hooks';

export const BucketCreateInfo = (): JSX.Element => {
  const [checked, setChecked] = useState(false);
  const setIsAccepted = useSetBucketCreateAccepted();

  const handleAccept = useCallback(() => {
    if (checked) {
      setIsAccepted(true);
      openCreateBucketModal();
    }
  }, [setIsAccepted, checked]);

  return (
    <Stack gap="xl" mt="xl" align="center">
      <StoragePublicNotes />

      <Stack gap="md" align="center">
        <Checkbox
          checked={checked}
          onChange={(e) => setChecked(e.currentTarget.checked)}
          label={
            <Text>
              I have read and I accept the{' '}
              <Anchor
                fw={700}
                component="span"
                onClick={() => openTermsModal()}
              >
                Terms and Conditions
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
