import { Box, Button, Card, Divider, Group, Text } from '@mantine/core';
import { IconCircleFilled } from '@tabler/icons-react';
import { BigAmount } from './BigAmount';

type BalanceLine = {
  label: string;
  amount: number;
  fiatUSD?: number;
};

type BalanceCardProps = {
  tokenSymbol?: string;
  inContract: BalanceLine;
  inWallet: BalanceLine;
  iconColor?: string;
  dividerColor?: string;
};

const formatToken = (n: number) =>
  new Intl.NumberFormat(undefined, { maximumFractionDigits: 4 }).format(n);

const formatUSD = (n?: number) =>
  n == null
    ? null
    : new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: 'USD',
      }).format(n);

export const BalanceCard = ({
  tokenSymbol = '$HAVE',
  inContract,
  inWallet,
  iconColor = 'var(--mantine-color-other-dhLightGreen)',
  dividerColor = 'var(--mantine-color-other-dhBeige)',
}: BalanceCardProps) => {
  return (
    <Card py="xl" role="region" aria-label="Balance">
      <Box px="lg">
        <Group fw={500} gap="xs">
          <IconCircleFilled color={iconColor} aria-hidden />
          <Text fw={500}>Balance</Text>
        </Group>

        <Group align="start" mt="md" gap="xs">
          <Text mt={6}>{inContract.label}:</Text>
          <Box ml={12}>
            <BigAmount
              value={formatToken(inContract.amount)}
              unit={tokenSymbol}
            />
            {inContract.fiatUSD != null && (
              <Text c="dimmed">{formatUSD(inContract.fiatUSD)}</Text>
            )}
          </Box>
        </Group>
      </Box>

      <Card.Section>
        <Divider my="lg" color={dividerColor} />
      </Card.Section>

      <Group align="start" px="lg" pt="xl" gap="xs">
        <Text mt={6}>{inWallet.label}:</Text>
        <Box ml={12}>
          <BigAmount value={formatToken(inWallet.amount)} unit={tokenSymbol} />
          {inWallet.fiatUSD != null && (
            <Text c="dimmed">{formatUSD(inWallet.fiatUSD)}</Text>
          )}
        </Box>
        <Button size="lg" fz={'sm'} mt={6} ml={'auto'}>
          Deposit
        </Button>
      </Group>
    </Card>
  );
};
