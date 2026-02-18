import { Grid, Stack, Text } from '@mantine/core';
import type { JSX } from 'react';
import { AddressOrIdentity } from '@/components/AddressOrIdentity/AddressOrIdentity';
import { useMspMetadata } from '@/hooks/chain/substrate/useMspMetadata';
import { ProviderCapacityProgressBar } from './ProviderCapacityProgressBar';
import { ProviderDetailsCollapse } from './ProviderDetailsCollapse';

interface Props {
  providerId: string;
}

export function MspDetails({ providerId }: Props): JSX.Element {
  const { data: metadata, isLoading } = useMspMetadata(providerId);

  return (
    <ProviderDetailsCollapse metadata={metadata}>
      <Grid gutter="md">
        <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
          <ProviderCapacityProgressBar
            capacity={metadata?.capacity ?? 0}
            capacityUsed={metadata?.capacityUsed ?? 0}
            isLoading={isLoading}
          />
        </Grid.Col>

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
            <AddressOrIdentity
              copyable
              address={metadata?.ownerAccount ?? ''}
            />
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
    </ProviderDetailsCollapse>
  );
}
