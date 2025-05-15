import { Card, Group, Text } from '@mantine/core';
import type { JSX } from 'react';

type Props = {
  vault: {
    id: number;
    name: string;
  };
};

export const VaultsRow = ({ vault }: Props): JSX.Element => {
  return (
    <Card m={'md'}>
      <Group>
        <Text>#{vault.id}</Text>
        <Text>{vault.name}</Text>
      </Group>
    </Card>
  );
};
