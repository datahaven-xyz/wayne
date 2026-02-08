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
  metadata: MSPMetadata | undefined;
}

export function MSPDetails({ metadata }: Props): JSX.Element {
  return (
    <Grid gutter="md">
      <Grid.Col span={{ base: 6, sm: 4 }}>
        <Stack gap={2}>
          <Text size="xs" c="dimmed">
            Buckets
          </Text>
          <Text size="sm" fw={500}>
            {metadata?.amountOfBuckets ?? '-'}
          </Text>
        </Stack>
      </Grid.Col>
      <Grid.Col span={{ base: 6, sm: 4 }}>
        <Stack gap={2}>
          <Text size="xs" c="dimmed">
            Value Props
          </Text>
          <Text size="sm" fw={500}>
            {metadata?.amountOfValueProps ?? '-'}
          </Text>
        </Stack>
      </Grid.Col>
      <Grid.Col span={{ base: 6, sm: 4 }}>
        <Stack gap={2}>
          <Text size="xs" c="dimmed">
            Sign Up Block
          </Text>
          <Text size="sm" fw={500}>
            {metadata?.signUpBlock?.toLocaleString() ?? '-'}
          </Text>
        </Stack>
      </Grid.Col>
      <Grid.Col span={{ base: 12, sm: 6 }}>
        <Stack gap={2}>
          <Text size="xs" c="dimmed">
            Owner
          </Text>
          <AddressOrIdentity address={metadata?.ownerAccount ?? ''} />
        </Stack>
      </Grid.Col>
      <Grid.Col span={{ base: 12, sm: 6 }}>
        <Stack gap={2}>
          <Text size="xs" c="dimmed">
            Payment Account
          </Text>
          <AddressOrIdentity address={metadata?.paymentAccount ?? ''} />
        </Stack>
      </Grid.Col>
    </Grid>
  );
}
