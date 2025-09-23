'use client';

import { Button, Group, rem, Stack, Text, TextInput } from '@mantine/core';
import { useState } from 'react';

export type AddFundsInnerProps = {
  tokenSymbol: string;
  defaultAmount?: string;
  usdPerToken?: number;
  onTransfer?: (amount: number) => void;
};

type Props = AddFundsInnerProps & { close: () => void };

export const CreateBucketModalContent = ({
  tokenSymbol,
  defaultAmount = '0.00',
  usdPerToken = 1,
  onTransfer,
  close,
}: Props) => {
  const [amount, setAmount] = useState<string>(defaultAmount);
  const parsed = Number(amount.replace(/[^0-9.]/g, '')) || 0;
  const usdEstimate = parsed * (usdPerToken ?? 0);

  return (
    <Stack gap="lg">
      <Text>Enter amount to deposit to your storage balance.</Text>

      <TextInput
        label="Amount"
        size="md"
        placeholder="0.00"
        mb={32}
        value={amount}
        onChange={(e) => setAmount(e.currentTarget.value)}
        labelProps={{ fw: 'bold', mb: 'xs' }}
        styles={{
          input: {
            paddingRight: rem(128),
            fontSize: 48,
            paddingTop: 32,
            paddingBottom: 32,
          },
        }}
        rightSectionWidth={128}
        rightSection={
          <Stack gap={0} align="flex-end" pr="xs">
            <Text fw={600}>{tokenSymbol}</Text>
            <Text size="xs" c="dimmed">
              {parsed > 0 ? `$${usdEstimate.toFixed(2)} USD` : ''}
            </Text>
          </Stack>
        }
      />

      <Group justify="end" mt="md">
        <Button
          variant="subtle"
          fz={'sm'}
          size="lg"
          color="gray"
          onClick={close}
          px="xs"
        >
          cancel
        </Button>
        <Button
          size="lg"
          fz={'sm'}
          px={48}
          onClick={() => {
            onTransfer?.(parsed);
            close();
          }}
          disabled={parsed <= 0}
        >
          TRANSFER
        </Button>
      </Group>
    </Stack>
  );
};
