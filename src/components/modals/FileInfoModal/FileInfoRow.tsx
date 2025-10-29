import { Group, Text } from '@mantine/core';
import type { JSX, ReactNode } from 'react';
import { Address } from '@/components/Address/Address';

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
  const isSimpleValue = typeof value === 'string' || typeof value === 'number';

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
      {!copyable && isSimpleValue && <Text>{value}</Text>}
      {!copyable && !isSimpleValue && value}
    </Group>
  );
};
