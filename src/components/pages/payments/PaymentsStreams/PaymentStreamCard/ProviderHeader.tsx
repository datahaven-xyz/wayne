import { Badge, Box, Group, Stack, Text } from '@mantine/core';
import { IconCloud, IconServer } from '@tabler/icons-react';
import type { PaymentProviderType } from 'node_modules/@storagehub-sdk/msp-client/dist/types';
import { Activity, type JSX } from 'react';
import { Address } from '@/components/Address/Address';

interface Props {
  providerType: PaymentProviderType;
  providerAddress: string;
  count: number;
  isLoading: boolean;
  isInsolvent: boolean;
}

export function ProviderHeader({
  providerType,
  providerAddress,
  count,
  isLoading,
  isInsolvent,
}: Props): JSX.Element {
  const isMSP = providerType === 'msp';
  const ProviderIcon = isMSP ? IconCloud : IconServer;

  return (
    <Box p="md" pb="sm">
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <Group gap="sm" wrap="nowrap">
          <Box p="xs" style={{ borderRadius: 'var(--mantine-radius-md)' }}>
            <ProviderIcon
              size={24}
              color={
                isMSP
                  ? 'var(--mantine-color-dhBlue-9)'
                  : 'var(--mantine-primary-color-9)'
              }
            />
          </Box>

          <Stack gap={2}>
            <Group gap="xs">
              <Text fw={600} size="sm">
                {isMSP ? 'Main Storage' : 'Backup Storage'}
              </Text>
              <Badge
                size="xs"
                variant="light"
                color={isMSP ? 'dhBlue' : 'pink'}
                tt="uppercase"
              >
                {providerType}
              </Badge>
            </Group>
            <Address
              address={providerAddress}
              copyable
              truncate
              pre={6}
              post={4}
            />
          </Stack>
        </Group>

        <Group gap="xs" wrap="nowrap">
          <Activity mode={count > 1 ? 'visible' : 'hidden'}>
            <Badge size="sm" variant="light" color="gray" radius="sm">
              {count} instances
            </Badge>
          </Activity>

          <Activity mode={!isLoading ? 'visible' : 'hidden'}>
            <Badge
              size="sm"
              variant="dot"
              color={isInsolvent ? 'red' : 'dhGreen'}
              radius="xl"
            >
              {isInsolvent ? 'Insolvent' : 'Ready'}
            </Badge>
          </Activity>
        </Group>
      </Group>
    </Box>
  );
}
