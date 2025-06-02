import { Address } from '@/components/Address/Address';
import { Group, Text } from '@mantine/core';
import type { JSX, ReactNode } from 'react';

interface InfoRowProps {
  label: string;
  value: ReactNode;
  copyable?: boolean;
  truncate?: boolean;
}

export const FileInfoRow = ({
  label,
  value,
  copyable = false,
  truncate = false,
}: InfoRowProps): JSX.Element => {
  return (
    <Group justify="space-between">
      <Text>{label}</Text>
      {copyable && (
        <Address
          address={value as string}
          copyable={copyable}
          truncate={truncate}
        />
      )}
      {!copyable && <Text>{value}</Text>}
    </Group>
  );
};
