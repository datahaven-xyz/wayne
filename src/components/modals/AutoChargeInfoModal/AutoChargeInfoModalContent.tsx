'use client';

import { Checkbox, Group, Stack, Text } from '@mantine/core';
import { useState } from 'react';
import { MspSignInButton } from '@/components/MspSignInButton';
import { TransparentButton } from '@/components/TransparentButton';
import { useChainConfig } from '@/hooks/useChainConfig';

type Props = { close: () => void };

export const AutoChargeInfoModalContent = ({ close }: Props) => {
  const chainConfig = useChainConfig();
  const tokenSymbol = chainConfig.asset.getSymbol();
  const [isAgreed, setIsAgreed] = useState(false);

  return (
    <Stack gap="lg">
      <Text>
        Welcome! Before you get started, please note that actions on the
        DataHaven network, such as uploading files and creating buckets, are not
        free. These operations consume network resources and will incur a small
        transaction fee in {tokenSymbol} tokens. By using the app, you agree
        that these fees will be automatically deducted from your connected
        wallet balance each time you perform one of these actions.
      </Text>

      <Checkbox
        label="I understand and agree that my wallet will be charged for storage actions."
        checked={isAgreed}
        onChange={(e) => setIsAgreed(e.currentTarget.checked)}
      />

      <Group justify="end" mt="md">
        <TransparentButton onClick={close}>cancel</TransparentButton>
        <MspSignInButton disabled={!isAgreed} onSuccess={close} />
      </Group>
    </Stack>
  );
};
