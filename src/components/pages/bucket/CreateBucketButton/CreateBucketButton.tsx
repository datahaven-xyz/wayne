'use client';

import { IconPlus } from '@tabler/icons-react';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { openCreateBucketModal } from '@/components/modals/CreateBucketModal/CreateBucketModal';

export const CreateBucketButton = (): JSX.Element => {
  return (
    <ActionButton
      rightSection={<IconPlus />}
      onClick={() => openCreateBucketModal()}
    >
      Create Bucket
    </ActionButton>
  );
};
