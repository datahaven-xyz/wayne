'use client';

import { Box } from '@mantine/core';
import type { JSX, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export default function PreviewChainLayout({ children }: Props): JSX.Element {
  return (
    <Box
      mih="100dvh"
      bg="var(--mantine-color-body)"
      display="flex"
      style={{ flexDirection: 'column' }}
    >
      {children}
    </Box>
  );
}
