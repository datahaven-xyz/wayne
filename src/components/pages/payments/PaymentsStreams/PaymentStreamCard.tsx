import {
  Badge,
  Card,
  Collapse,
  Divider,
  Group,
  Stack,
  Text,
  Title,
  UnstyledButton,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconChevronDown, IconChevronUp } from '@tabler/icons-react';
import type { JSX } from 'react';
import { Address } from '@/components/Address/Address';
import { TokenAmount } from '@/components/TokenAmount';
import type { DappPaymentStream } from '@/services/mspService/types';
import { BSPDetails } from './BSPDetails';
import { MSPDetails } from './MSPDetails';

interface Props {
  stream: DappPaymentStream;
  index: number;
}

export const PaymentStreamCard = ({ stream, index }: Props): JSX.Element => {
  const [opened, { toggle }] = useDisclosure(false);
  const isMSP = stream.providerType === 'msp';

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

      <Divider my="sm" />

      <UnstyledButton onClick={toggle} w="100%">
        <Group justify="space-between">
          <Text size="sm" c="dimmed" fw={500}>
            More Details
          </Text>
          {opened ? <IconChevronUp size={16} /> : <IconChevronDown size={16} />}
        </Group>
      </UnstyledButton>

      <Collapse in={opened}>
        <Stack mt="sm">
          {isMSP ? (
            <MSPDetails providerId={stream.provider} />
          ) : (
            <BSPDetails providerId={stream.provider} />
          )}
        </Stack>
      </Collapse>
    </Card>
  );
};
