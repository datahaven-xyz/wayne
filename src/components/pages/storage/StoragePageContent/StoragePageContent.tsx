'use client';

import { Card, Text } from '@mantine/core';
import type { JSX } from 'react';
import { useBucketList } from '@/hooks/useDhSdk';

export const StoragePageContent = (): JSX.Element => {
  const { data, isLoading } = useBucketList();

  console.log(data);
  return (
    <Card>
      <Text>storage content</Text>
      {isLoading ? 'Loading Buckets...' : 'List of buckets ready'}
    </Card>
  );
};
