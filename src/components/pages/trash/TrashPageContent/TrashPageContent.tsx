'use client';

import { TrashFileTable } from '@/components/pages/trash/TrashFileTable';
import { Stack } from '@mantine/core';
import type { JSX } from 'react';

export const TrashPageContent = (): JSX.Element => {
  return (
    <Stack>
      <TrashFileTable />
    </Stack>
  );
};
