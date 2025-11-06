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
    <Group gap="sm" align="center">
      <Text fw={600} size="sm" c="dimmed" style={{ width: 140 }}>
        {label}
      </Text>
      {value}
    </Group>
  );
}

export const PaymentStreamCard = ({ stream, index }: Props): JSX.Element => {
  return (
    <Card
      p={{ sm: 'xl', base: 'lg' }}
      h="100%"
      withBorder
      shadow="sm"
      radius="md"
      role="region"
      aria-label="Payment stream"
    >
      <Group justify="space-between" wrap="nowrap" mb="sm">
        <Title fz={{ base: 20, sm: 24 }} order={3}>
          #{index} Payment Stream
        </Title>
        <Badge variant="light" size="xl" radius="sm" tt="uppercase">
          {stream.providerType}
        </Badge>
      </Group>

      <Stack gap="xs">
        <InfoRow
          label="Provider"
          value={<Address address={stream.provider} copyable truncate />}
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
