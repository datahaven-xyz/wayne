import { Card, Divider, Group, Text, Title } from '@mantine/core';
import type { JSX } from 'react';
import { Address } from '@/components/Address/Address';
import type { DappPaymentStream } from '@/services/mspService/types';

type Props = {
  stream: DappPaymentStream;
  index: number;
};

export const PaymentStreamCard = ({ stream, index }: Props): JSX.Element => {
  return (
    <Card p="xl" h="100%" role="region" aria-label="Payment stream">
      <Title order={2}>#{index} Payment Stream </Title>
      <Divider my="md" />
      <Group>
        <Text fw={500}>Provider:</Text>
        <Address address={stream.provider} copyable />
      </Group>

      <Group>
        <Text fw={500}>Provider Type:</Text>
        <Text>{stream.providerType}</Text>
      </Group>

      <Group>
        <Text fw={500}>Total Amount Paid:</Text>
        <Text>{stream.totalAmountPaid}</Text>
      </Group>

      <Group>
        <Text fw={500}>Cost Per Tick:</Text>
        <Text>{stream.costPerTick}</Text>
      </Group>
    </Card>
  );
};
