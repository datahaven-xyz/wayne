import { Badge, Card, Group, Stack, Text, Title } from '@mantine/core';
import type { JSX } from 'react';
import { Address } from '@/components/Address/Address';
import { TokenAmount } from '@/components/TokenAmount';
import type { DappPaymentStream } from '@/services/mspService/types';

interface Props {
  stream: DappPaymentStream;
  index: number;
}

export const PaymentStreamCard = ({ stream, index }: Props): JSX.Element => {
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
          #{index} Payment Stream
        </Title>
        <Group gap="sm" wrap="nowrap">
          <Address
            address={stream.provider}
            copyable
            truncate
            pre={6}
            post={4}
          />
          <Badge variant="light" size="lg" radius="sm">
            <Text size="xs" fw={600} tt="uppercase">
              {stream.providerType}
            </Text>
          </Badge>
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
    </Card>
  );
};
