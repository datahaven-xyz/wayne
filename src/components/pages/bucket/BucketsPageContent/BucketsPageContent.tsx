'use client';
import { Group } from '@mantine/core';
import type { JSX } from 'react';
import { Buckets } from '@/components/pages/bucket/Buckets';
import { CreateBucketButton } from '@/components/pages/bucket/CreateBucketButton';

export const BucketsPageContent = (): JSX.Element => {
  return (
    <>
      <Group justify="flex-end">
        <CreateBucketButton />
      </Group>
      <Buckets />
    </>
  );
};
