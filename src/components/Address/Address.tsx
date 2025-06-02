import { CopyIcon } from '@/components/CopyIcon';
import { ellipsis } from '@/utils/address';
import { Group, Text } from '@mantine/core';
import type { JSX } from 'react';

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
    <Group gap="xs">
      <Text bg={'var(--mantine-color-other-dhLightGreen)'}>
        {truncatedAddress}
      </Text>
      {copyable && <CopyIcon value={address} />}
    </Group>
  );
};
