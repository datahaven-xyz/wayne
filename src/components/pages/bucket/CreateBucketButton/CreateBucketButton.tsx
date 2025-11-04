'use client';

import { IconPlus } from '@tabler/icons-react';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { openCreateBucketModal } from '@/components/modals/CreateBucketModal';
import { useBucketCreateAccepted } from '@/state/bucketCreateInfo/bucketCreateInfo.hooks';

export const CreateBucketButton = (): JSX.Element => {
  const isBucketCreateAccepted = useBucketCreateAccepted();

  return (
    <ActionButton
      disabled={!isBucketCreateAccepted}
      rightSection={<IconPlus />}
      onClick={() => openCreateBucketModal()}
    >
      Create Bucket
    </ActionButton>
  );
};
