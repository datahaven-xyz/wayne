'use client';

import { EmptyTrashButton } from '@/components/pages/trash/EmptyTrashButton';
import { TrashFileTable } from '@/components/pages/trash/TrashFileTable';
import type { JSX } from 'react';

export const TrashPageContent = (): JSX.Element => {
  return (
    <>
      <EmptyTrashButton />
      <TrashFileTable />
    </>
  );
};
