'use client';
import { Group } from '@mantine/core';
import type { JSX } from 'react';
import { MainTitle } from '@/components/MainTitle';
import { Buckets } from '@/components/pages/bucket/Buckets';
import { CreateBucketButton } from '@/components/pages/bucket/CreateBucketButton';
import classes from './BucketsPageContent.module.css';

export const BucketsPageContent = (): JSX.Element => {
  return (
    <>
      <Group
        justify={'space-between'}
        className={classes.BucketsPageContent}
        align="center"
      >
        <MainTitle hiddenFrom="sm" mb={0} title="Buckets" tooltip="Buckets" />

        <CreateBucketButton />
      </Group>
      <Buckets />
    </>
  );
};
