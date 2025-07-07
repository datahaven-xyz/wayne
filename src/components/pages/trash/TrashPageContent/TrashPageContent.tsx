'use client';

import type { JSX } from 'react';
import { EmptyTrashButton } from '@/components/pages/trash/EmptyTrashButton';
import { TrashFileTable } from '@/components/pages/trash/TrashFileTable';

export const TrashPageContent = (): JSX.Element => {
  return (
    <>
      <EmptyTrashButton />
      <TrashFileTable />
    </>
  );
};
