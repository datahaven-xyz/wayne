import { Badge, Card, Group, Stack, Text, Title } from '@mantine/core';
import type { JSX, ReactNode } from 'react';
import { Address } from '@/components/Address/Address';
import { TokenAmount } from '@/components/TokenAmount';
import type { DappPaymentStream } from '@/services/mspService/types';

interface Props {
  stream: DappPaymentStream;
  index: number;
}

interface InfoRowProps {
  label: string;
  value: ReactNode;
}

function InfoRow({ label, value }: InfoRowProps): JSX.Element {
  return (
    <Group gap="xs" align="center">
      <Text fw={600} size="xs" c="dimmed" w={{ base: 96, sm: 120 }}>
        {label}
      </Text>
      {value}
    </Group>
  );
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
        <Badge variant="light" size="md" radius="sm" tt="uppercase">
          {stream.providerType}
        </Badge>
      </Group>

      <Stack gap={4}>
        <InfoRow
          label="Provider"
          value={
            <Address
              address={stream.provider}
              copyable
              truncate
              pre={6}
              post={4}
            />
          }
        />
        <InfoRow
          label="Total Paid"
          value={<TokenAmount amount={stream.totalAmountPaid} />}
        />
        <InfoRow
          label="Cost / Tick"
          value={<TokenAmount amount={stream.costPerTick} />}
        />
      </Stack>
    </Card>
  );
};
