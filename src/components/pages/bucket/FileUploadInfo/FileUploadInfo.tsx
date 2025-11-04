import { Card, List, Stack, Text, Title } from '@mantine/core';
import type { JSX } from 'react';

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

      <Card withBorder radius="lg" px="xl" py="lg" maw={880}>
        <Stack gap="md">
          <Title order={4}>Please, note:</Title>
          <List spacing="sm" withPadding>
            <List.Item>
              <Text>
                Funds will be charged to your account{' '}
                <Text span fw="bold">
                  automatically
                </Text>{' '}
                by the network
              </Text>
            </List.Item>
            <List.Item>
              Uploaded content will be visible and searchable by everyone
            </List.Item>
            <List.Item>Anyone can download your files</List.Item>
            <List.Item>
              Files are stored on Autonomy's network so they can't be deleted by
              anyone
            </List.Item>
            <List.Item>
              Encryption is available but the encrypted file will be public
            </List.Item>
          </List>
        </Stack>
      </Card>
    </Stack>
  );
};
