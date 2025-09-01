import { Group, Text } from '@mantine/core';

export const BigAmount = ({ value, unit }: { value: string; unit: string }) => (
  <Group>
    <Text
      ff={'RB Kreol Text'}
      fw={400}
      size="64px"
      style={{ lineHeight: 1, display: 'flex', alignItems: 'center' }}
    >
      {value}
    </Text>
    <Text span fw={500} ml={16} size="md">
      {unit}
    </Text>
  </Group>
);
