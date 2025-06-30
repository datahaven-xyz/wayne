import {
  Badge,
  Button,
  Card,
  Container,
  Divider,
  Group,
  SegmentedControl,
  Select,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from '@mantine/core';
import {
  IconCurrencyDollar,
  IconHistory,
  IconRocket,
  IconShare,
  IconShieldLock,
} from '@tabler/icons-react';
import { type JSX, useState } from 'react';

function Feature({
  icon: Icon,
  children,
}: {
  icon: typeof IconHistory;
  children: React.ReactNode;
}) {
  return (
    <Group gap={6}>
      <ThemeIcon variant="light" size="sm" radius="xl">
        <Icon size={14} />
      </ThemeIcon>
      <Text size="sm">{children}</Text>
    </Group>
  );
}

export const Subscription = (): JSX.Element => {
  const [token, setToken] = useState('GLMR');
  const [billing, setBilling] = useState('monthly');
  const price = billing === 'monthly' ? 80 : 80 * 12 * 0.8; // 20% discount yearly

  return (
    <Container size="sm" py="xl">
      <Stack gap="xl">
        {/* Header */}
        <Group justify="space-between" align="center">
          <Title order={3}>Subscription</Title>
          <Group gap="xs">
            <Text size="sm">Pay in:</Text>
            <SegmentedControl
              size="xs"
              data={[
                { label: 'Moonbeam (GLMR)', value: 'GLMR' },
                { label: 'USDC', value: 'USDC' },
              ]}
              value={token}
              onChange={setToken}
            />
          </Group>
        </Group>

        <Group grow align="flex-start" gap="lg">
          {/* Free Plan */}
          <Card shadow="sm" radius="md" withBorder>
            <Stack gap="md">
              <Badge color="gray" variant="filled" radius="sm" size="lg">
                Standard
              </Badge>
              <Text fw={700} fz="xl">
                Free
              </Text>
              <Text size="xs" c="dimmed">
                Forever
              </Text>

              <Divider my="sm" />

              <Stack gap="xs">
                <Feature icon={IconShieldLock}>End-to-end encryption</Feature>
                <Feature icon={IconShare}>Sharing and access control</Feature>
                <Feature icon={IconHistory}>Files hosted for 30 days</Feature>
              </Stack>
            </Stack>
          </Card>

          {/* Pro Plan */}
          <Card shadow="lg" radius="md" withBorder>
            <Stack gap="md">
              <Group justify="space-between">
                <Badge color="indigo" variant="filled" radius="sm" size="lg">
                  Pro
                </Badge>
                <Select
                  data={[
                    { label: '1 TB', value: '1' },
                    { label: '2 TB', value: '2' },
                    { label: '5 TB', value: '5' },
                  ]}
                  defaultValue="1"
                  size="xs"
                />
              </Group>

              <Group gap={4} align="baseline">
                <IconCurrencyDollar size={24} />
                <Text fw={700} fz="38px" lh={1}>
                  {price.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </Text>
              </Group>

              <SegmentedControl
                size="xs"
                fullWidth
                value={billing}
                onChange={setBilling}
                data={[
                  { label: 'Monthly', value: 'monthly' },
                  { label: 'Yearly (save 20%)', value: 'yearly' },
                ]}
              />

              <Divider my="sm" />

              <Stack gap="xs">
                <Feature icon={IconShieldLock}>End-to-end encryption</Feature>
                <Feature icon={IconShare}>Sharing and access control</Feature>
                <Feature icon={IconHistory}>
                  Files hosted for the duration of your subscription
                </Feature>
                <Feature icon={IconRocket}>Priority support</Feature>
              </Stack>

              <Button radius="md" size="md" fullWidth>
                Turn Pro →
              </Button>
            </Stack>
          </Card>
        </Group>
      </Stack>
    </Container>
  );
};
