import { Text } from '@mantine/core';

export const ErrorText = ({ children }: { children: React.ReactNode }) => {
  return (
    <Text
      c="red"
      fw={500}
      style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}
    >
      {children}
    </Text>
  );
};
