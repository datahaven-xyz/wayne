import { Group, Text } from '@mantine/core';
import { isValidElement, type JSX, type ReactNode } from 'react';
import { Address } from '@/components/Address/Address';
import classes from './FileInfoRow.module.css';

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
  const isComponent = isValidElement(value);

  return (
    <Group justify="space-between" className={classes.FileInfoRow}>
      <Text>{label}</Text>
      {copyable && (
        <Address
          address={value as string}
          copyable={copyable}
          truncate={truncate}
        />
      )}
      {!copyable && !isComponent && <Text>{value}</Text>}
      {!copyable && isComponent && value}
    </Group>
  );
};
