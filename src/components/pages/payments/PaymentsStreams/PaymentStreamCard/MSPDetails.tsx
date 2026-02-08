import { Grid, Stack, Text } from '@mantine/core';
import type { JSX } from 'react';
import { AddressOrIdentity } from '@/components/AddressOrIdentity/AddressOrIdentity';

interface MSPMetadata {
  amountOfBuckets?: number;
  amountOfValueProps?: number;
  signUpBlock?: number;
  ownerAccount?: string;
  paymentAccount?: string;
}

interface Props {
  metadata?: MSPMetadata;
}

export function MSPDetails({ metadata }: Props): JSX.Element {
  return (
    <Grid gutter="md">
      <Grid.Col span={{ base: 12, xs: 6, lg: 4 }}>
        <Stack gap={2}>
          <Text size="xs" c="dimmed">
            Buckets
          </Text>
          <Text size="sm" fw={500}>
            {metadata?.amountOfBuckets ?? '-'}
          </Text>
        </Stack>
      </Grid.Col>
      <Grid.Col span={{ base: 12, xs: 6, lg: 4 }}>
        <Stack gap={2}>
          <Text size="xs" c="dimmed">
            Value Props
          </Text>
          <Text size="sm" fw={500}>
            {metadata?.amountOfValueProps ?? '-'}
          </Text>
        </Stack>
      </Grid.Col>
      <Grid.Col span={{ base: 12, xs: 6, lg: 4 }}>
        <Stack gap={2}>
          <Text size="xs" c="dimmed">
            Sign Up Block
          </Text>
          <Text size="sm" fw={500}>
            {metadata?.signUpBlock?.toLocaleString() ?? '-'}
          </Text>
        </Stack>
      </Grid.Col>
      <Grid.Col span={{ base: 12, xs: 6, lg: 4 }}>
        <Stack gap={2}>
          <Text size="xs" c="dimmed">
            Owner
          </Text>
          <AddressOrIdentity copyable address={metadata?.ownerAccount ?? ''} />
        </Stack>
      </Grid.Col>
      <Grid.Col span={{ base: 12, xs: 6, lg: 4 }}>
        <Stack gap={2}>
          <Text size="xs" c="dimmed">
            Payment Account
          </Text>
          <AddressOrIdentity
            copyable
            address={metadata?.paymentAccount ?? ''}
          />
        </Stack>
      </Grid.Col>
    </Grid>
  );
}
