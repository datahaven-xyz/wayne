import { Stack, Text, UnstyledButton } from '@mantine/core';
import { IconChevronRight } from '@tabler/icons-react';
import type { JSX } from 'react';

const securityOptions = [
  { label: 'Recovery phrase' },
  { label: 'Reset password' },
  { label: 'Reset keys' },
];

export function Security(): JSX.Element {
  return (
    <Stack gap={0}>
      {securityOptions.map((option, idx) => (
        <UnstyledButton
          key={option.label}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 0',
            borderBottom:
              idx < securityOptions.length - 1
                ? '1px solid var(--mantine-color-gray-3)'
                : undefined,
          }}
        >
          <Text size="sm">{option.label}</Text>
          <IconChevronRight size={18} />
        </UnstyledButton>
      ))}
    </Stack>
  );
}
