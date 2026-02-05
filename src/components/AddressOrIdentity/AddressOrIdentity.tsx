import { Group, Text } from '@mantine/core';
import type { JSX } from 'react';
import { CopyIcon } from '@/components/CopyIcon';
import { useIdentity } from '@/hooks/chain/substrate/useIdentities';
import { candidateDisplay } from '@/utils/address';

type Props = {
  address: string;
  withAddress?: boolean;
  copyable?: boolean;
};

export const AddressOrIdentity = ({
  address,
  withAddress = false,
  copyable = false,
}: Props): JSX.Element => {
  const proxyIdentity = useIdentity(address);
  const hasIdentity = proxyIdentity?.display;

  return (
    <Group gap={'xs'}>
      <Text>{candidateDisplay(proxyIdentity, address)}</Text>
      {withAddress && hasIdentity && (
        <Text c="dimmed">{candidateDisplay(undefined, address, 5, 5)}</Text>
      )}
      {copyable && <CopyIcon value={address} />}
    </Group>
  );
};
