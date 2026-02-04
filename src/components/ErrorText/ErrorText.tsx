import { Text, type TextProps } from '@mantine/core';

interface ErrorTextProps extends Omit<TextProps, 'c' | 'fw'> {
  children: React.ReactNode;
}

export function ErrorText({ children, style, ...rest }: ErrorTextProps) {
  return (
    <Text
      c="red"
      fw={500}
      style={{ wordBreak: 'break-word', overflowWrap: 'break-word', ...style }}
      {...rest}
    >
      {children}
    </Text>
  );
}
