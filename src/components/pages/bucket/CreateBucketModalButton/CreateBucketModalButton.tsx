'use client';

import { IconPlus } from '@tabler/icons-react';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { openCreateBucketModal } from '@/components/modals/CreateBucketModal';
import { useBucketList } from '@/hooks/dataHaven/msp/useDhSdk';
import { useBucketCreateAccepted } from '@/state/bucketCreateInfo/bucketCreateInfo.hooks';

export const CreateBucketModalButton = (): JSX.Element => {
  const isBucketCreateAccepted = useBucketCreateAccepted();
  const { data: buckets } = useBucketList();

  const disabled = !isBucketCreateAccepted && !buckets?.length;

  //TODO: delete after deploy
  return (
    <ActionButton
      disabled={disabled}
      fz={{ base: 'sm', xs: 'md' }}
      rightSection={<IconPlus />}
      onClick={() => openCreateBucketModal.a()}
      data-testid={'button-create-bucket-start'}
    >
      Create Bucket
    </ActionButton>
  );
};
