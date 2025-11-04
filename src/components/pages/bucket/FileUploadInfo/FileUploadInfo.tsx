import { Stack, Text, Title } from '@mantine/core';
import type { JSX } from 'react';
import { StoragePublicNotes } from '@/components/pages/bucket/components/StoragePublicNotes';

export const FileUploadInfo = (): JSX.Element => {
  return (
    <Stack gap="xl" mt="xl" align="center">
      <Stack gap={4} align="center">
        <Title order={2} ta="center">
          Make your first upload
        </Title>
        <Text ta="center" maw={720}>
          Use it as regular cloud storage, but with the guarantee that your data
          will never be lost.
        </Text>
      </Stack>

      <StoragePublicNotes />
    </Stack>
  );
};
