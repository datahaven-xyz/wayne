'use client';
import { Group } from '@mantine/core';
import type { JSX } from 'react';
import { MainTitle } from '@/components/MainTitle';
import { Buckets } from '@/components/pages/bucket/Buckets';
import { CreateBucketModalButton } from '@/components/pages/bucket/CreateBucketModalButton';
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

        <CreateBucketModalButton />
      </Group>
      <Buckets />
    </>
  );
};
