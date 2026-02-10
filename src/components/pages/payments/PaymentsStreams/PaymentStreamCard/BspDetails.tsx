import { Grid, Stack, Text } from '@mantine/core';
import type { JSX } from 'react';
import { Address } from '@/components/Address/Address';
import { AddressOrIdentity } from '@/components/AddressOrIdentity/AddressOrIdentity';
import { useBspMetadata } from '@/hooks/chain/substrate/useBspMetadata';
import { ProviderCapacityProgressBar } from './ProviderCapacityProgressBar';
import { ProviderDetailsCollapse } from './ProviderDetailsCollapse';

interface Props {
  providerId: string;
}

export function BspDetails({ providerId }: Props): JSX.Element {
  const { data: metadata, isLoading } = useBspMetadata(providerId);
  return (
    <ProviderDetailsCollapse metadata={metadata}>
      <Grid>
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
              Reputation
            </Text>
            <Text size="sm" fw={500}>
              {metadata?.reputationWeight ?? '-'}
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
              Root
            </Text>
            <Address
              address={metadata?.root ?? ''}
              truncate
              copyable
              pre={6}
              post={4}
            />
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
