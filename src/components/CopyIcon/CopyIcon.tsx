import { Box } from '@mantine/core';
import { useClipboard } from '@mantine/hooks';
import { IconCheck, IconCopy } from '@tabler/icons-react';

interface Props {
  value: string | undefined;
  size?: number;
  color?: string;
}

export function CopyIcon({ value = '', size = 18, color }: Props) {
  const { copied, copy } = useClipboard({ timeout: 500 });

  return (
    <>
      <Box
        onClick={(e) => {
          e.stopPropagation();
          copy(value);
        }}
        style={{ cursor: 'pointer' }}
        role={'button'}
        tabIndex={0}
        pt={4}
      >
        {copied ? (
          <IconCheck
            size={size}
            stroke={1.5}
            radius={'xl'}
            color={copied ? 'teal' : color || 'gray'}
          />
        ) : (
          <IconCopy
            style={{ marginLeft: '0px', paddingLeft: '0px' }}
            size={size}
            stroke={1.5}
            radius={'xl'}
            color={copied ? 'teal' : color || 'gray'}
          />
        )}
      </Box>
    </>
  );
}
