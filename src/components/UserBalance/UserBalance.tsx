import { Group, Text } from '@mantine/core';
import type { JSX } from 'react';
import { TokenAmount } from '@/components/TokenAmount';
import { useDhBalances } from '@/hooks/chain/substrate/useDhChainBalances';
import { isNotDefined } from '@/utils/common';

export const UserBalance = (): JSX.Element => {
  const balance = useDhBalances();
  return (
    <Group gap="xs">
      <Text visibleFrom="md" fw={600}>
        Balance:
      </Text>
      <TokenAmount
        amount={balance?.free}
        isLoading={isNotDefined(balance)}
        showLoaderBeforeMount
        maxDecimals={2}
      />
    </Group>
  );
};
