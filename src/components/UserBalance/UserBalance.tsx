import { Group, Text, useMantineTheme } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import type { JSX } from 'react';
import { TokenAmount } from '@/components/TokenAmount';
import { useDhBalances } from '@/hooks/chain/substrate/useDhChainBalances';
import { isNotDefined } from '@/utils/common';

export const UserBalance = (): JSX.Element => {
  const balance = useDhBalances();
  const theme = useMantineTheme();
  const isSmUp = useMediaQuery(`(min-width: ${theme.breakpoints.sm})`);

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
        compact={!isSmUp}
        size={isSmUp ? 'sm' : 'xs'}
      />
    </Group>
  );
};
