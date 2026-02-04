import { Card, List, Stack, Text, Title } from '@mantine/core';
import type { JSX } from 'react';

export function StoragePublicNotes(): JSX.Element {
  return (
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
            Content uploaded to public bucket is visible and searchable by
            anyone
          </List.Item>
          <List.Item>
            Anyone can download your files (from public buckets)
          </List.Item>
          <List.Item>
            Files are stored on DataHaven's network and cannot be deleted by any
            party except the owner
          </List.Item>
          {/* <List.Item>
            The private files are encrypted; however, these encrypted files are
            still publicly available.
          </List.Item> */}
        </List>
      </Stack>
    </Card>
  );
}
