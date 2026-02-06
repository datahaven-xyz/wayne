import {
  Badge,
  Card,
  Collapse,
  Group,
  Progress,
  Skeleton,
  Stack,
  Text,
  Title,
  UnstyledButton,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconChevronDown, IconChevronUp } from '@tabler/icons-react';
import type { JSX } from 'react';
import { AddressOrIdentity } from '@/components/AddressOrIdentity/AddressOrIdentity';
import { TokenAmount } from '@/components/TokenAmount';
import type { ProviderMetadata } from '@/hooks/payments/types';
import type { AggregatedPaymentStream } from '@/services/mspService/types';
import { PROVIDER_STATUS_CONFIG } from '@/utils/provider';

interface Props {
  stream: AggregatedPaymentStream;
  index: number;
  providerMetadata?: ProviderMetadata;
  isLoadingMetadata?: boolean;
}

export const PaymentStreamCard = ({
  stream,
  index,
  providerMetadata,
  isLoadingMetadata,
}: Props): JSX.Element => {
  const [detailsOpened, { toggle: toggleDetails }] = useDisclosure(false);
  const hasMetadata = Boolean(providerMetadata);
  const capacityPercent = providerMetadata?.capacityUsedPercent ?? 0;
  const canShowDetails = !isLoadingMetadata && hasMetadata;
  const statusConfig =
    PROVIDER_STATUS_CONFIG[providerMetadata?.status ?? 'unknown'];

  return (
    <Card
      p={{ sm: 'md', base: 'sm' }}
      withBorder
      shadow="xs"
      radius="md"
      role="region"
      aria-label="Payment stream"
    >
      <Group justify="space-between" wrap="nowrap" mb="xs">
        <Title fz={{ base: 16, sm: 18 }} order={4}>
          #{index}
        </Title>
        <Group gap="sm" wrap="nowrap">
          <AddressOrIdentity address={stream.provider} withAddress copyable />
          <Badge variant="light" size="lg" radius="sm">
            <Text size="xs" fw={600} tt="uppercase">
              {stream.providerType}
            </Text>
          </Badge>
          <Badge variant="outline" size="lg" radius="sm">
            <Text size="xs" fw={600}>
              {stream.streamCount}{' '}
              {stream.streamCount === 1 ? 'stream' : 'streams'}
            </Text>
          </Badge>
          {hasMetadata && (
            <Badge
              variant="light"
              color={statusConfig.color}
              size="lg"
              radius="sm"
            >
              <Text size="xs" fw={600}>
                {statusConfig.label}
              </Text>
            </Badge>
          )}
        </Group>
      </Group>

      <Group gap="xl" wrap="wrap">
        <Stack gap={2}>
          <Text fw={600} size="xs" c="dimmed">
            Total Paid
          </Text>
          <TokenAmount amount={stream.totalAmountPaid} />
        </Stack>
        <Stack gap={2}>
          <Text fw={600} size="xs" c="dimmed">
            Cost / Tick
          </Text>
          <TokenAmount amount={stream.costPerTick} />
        </Stack>
      </Group>

      {isLoadingMetadata && (
        <Stack gap="xs" mt="sm">
          <Skeleton height={8} radius="xl" />
          <Skeleton height={12} width="60%" />
        </Stack>
      )}

      {canShowDetails && (
        <>
          <UnstyledButton onClick={toggleDetails} mt="sm">
            <Group gap={4}>
              <Text size="sm" c="dimmed" fw={500}>
                {detailsOpened ? 'Hide details' : 'Show details'}
              </Text>
              {detailsOpened ? (
                <IconChevronUp size={16} color="var(--mantine-color-dimmed)" />
              ) : (
                <IconChevronDown
                  size={16}
                  color="var(--mantine-color-dimmed)"
                />
              )}
            </Group>
          </UnstyledButton>

          <Collapse in={detailsOpened}>
            <Stack gap="xs" mt="sm">
              <Stack gap={4}>
                <Group justify="space-between">
                  <Text fw={600} size="xs" c="dimmed">
                    Capacity
                  </Text>
                  <Text size="xs" c="dimmed">
                    {providerMetadata?.capacityUsedLabel ?? '—'} /{' '}
                    {providerMetadata?.capacityLabel ?? '—'} ({capacityPercent}
                    %)
                  </Text>
                </Group>
                <Progress
                  value={capacityPercent}
                  size="sm"
                  radius="xl"
                  color={capacityPercent > 90 ? 'red' : 'blue'}
                />
              </Stack>

              <Group gap="xl" wrap="wrap">
                {providerMetadata?.reputationWeight !== undefined && (
                  <Stack gap={2}>
                    <Text fw={600} size="xs" c="dimmed">
                      Reputation
                    </Text>
                    <Text size="sm">{providerMetadata.reputationWeight}</Text>
                  </Stack>
                )}
                {providerMetadata?.amountOfBuckets !== undefined && (
                  <Stack gap={2}>
                    <Text fw={600} size="xs" c="dimmed">
                      Buckets
                    </Text>
                    <Text size="sm">
                      {providerMetadata.amountOfBuckets.toLocaleString()}
                    </Text>
                  </Stack>
                )}
                {providerMetadata?.amountOfValueProps !== undefined && (
                  <Stack gap={2}>
                    <Text fw={600} size="xs" c="dimmed">
                      Value Props
                    </Text>
                    <Text size="sm">
                      {providerMetadata.amountOfValueProps.toLocaleString()}
                    </Text>
                  </Stack>
                )}
                {providerMetadata?.signUpBlock !== undefined && (
                  <Stack gap={2}>
                    <Text fw={600} size="xs" c="dimmed">
                      Sign-up Block
                    </Text>
                    <Text size="sm">
                      {providerMetadata.signUpBlock.toLocaleString()}
                    </Text>
                  </Stack>
                )}
              </Group>

              <Group gap="xl" wrap="wrap">
                {providerMetadata?.ownerAccount && (
                  <Stack gap={2}>
                    <Text fw={600} size="xs" c="dimmed">
                      Owner Account
                    </Text>
                    <AddressOrIdentity
                      address={providerMetadata.ownerAccount}
                      withAddress
                      copyable
                    />
                  </Stack>
                )}
                {providerMetadata?.paymentAccount && (
                  <Stack gap={2}>
                    <Text fw={600} size="xs" c="dimmed">
                      Payment Account
                    </Text>
                    <AddressOrIdentity
                      address={providerMetadata.paymentAccount}
                      withAddress
                      copyable
                    />
                  </Stack>
                )}
              </Group>
            </Stack>
          </Collapse>
        </>
      )}
    </Card>
  );
};
