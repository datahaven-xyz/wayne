import { Group, Text } from '@mantine/core';
import type { JSX } from 'react';
import { CopyIcon } from '@/components/CopyIcon';
import { ellipsis } from '@/utils/address';

type Props = {
  address: string;
  copyable?: boolean;
  truncate?: boolean;
  pre?: number;
  post?: number;
};

export const Address = ({
  address,
  copyable = false,
  truncate = false,
  pre = 10,
  post = 8,
}: Props): JSX.Element => {
  const truncatedAddress = truncate ? ellipsis(address, pre, post) : address;

  return (
    <Group gap={2}>
      <Text
        c="var(--mantine-color-black)"
        bg={'var(--mantine-color-other-dhLightGreen)'}
        mr={0}
        px="xs"
        p={2}
        style={(theme) => ({
          borderRadius: theme.radius.md,
          display: 'inline-block',
        })}
      >
        {truncatedAddress}
      </Text>
      {copyable && <CopyIcon value={address} />}
    </Group>
  );
};
