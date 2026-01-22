'use client';
import { Box, Card } from '@mantine/core';
import { useDebouncedCallback } from '@mantine/hooks';
import { type JSX, useEffect } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PageLoader } from '@/components/PageLoader';
import { BucketCreateInfo } from '@/components/pages/bucket/BucketCreateInfo';
import { useBucketList } from '@/hooks/dataHaven/msp/useDhSdk';
import { useBucketCreateAccepted } from '@/state/bucketCreateInfo/bucketCreateInfo.hooks';
import {
  usePendingBuckets,
  useResolvePendingBuckets,
} from '@/state/pendingBuckets/pendingBuckets.hooks';
import { isNotDefined } from '@/utils/common';
import { BucketsCardStack } from './BucketsCardStack';
import { BucketsTable } from './BucketsTable';

type Props = {
  isReadOnly?: boolean;
};

export const Buckets = ({ isReadOnly = false }: Props): JSX.Element => {
  const { data, refetch, isLoading } = useBucketList();
  const resolvePendingBuckets = useResolvePendingBuckets();
  const pendingBuckets = usePendingBuckets();
  const refetchAfterTimeout = useDebouncedCallback(() => refetch(), 15_000);
  const isBucketCreateAccepted = useBucketCreateAccepted();
  useEffect(() => {
    if (pendingBuckets) {
      refetchAfterTimeout();
    }
  }, [pendingBuckets, refetchAfterTimeout]);

  useEffect(() => {
    resolvePendingBuckets(data ?? []);
  }, [data, resolvePendingBuckets]);

  if (isLoading || isNotDefined(data)) {
    return <PageLoader />;
  }

  const hasData = !!data.length || !!pendingBuckets?.length;

  if (!hasData && !isBucketCreateAccepted) {
    return <BucketCreateInfo />;
  }

  if (!hasData) {
    return (
      <Card mt={'lg'}>
        <NoRecordsFound label="No buckets found" />
      </Card>
    );
  }
  return (
    <>
      <Box visibleFrom="md">
        <BucketsTable
          buckets={data}
          pendingBuckets={pendingBuckets ?? []}
          isReadOnly={isReadOnly}
        />
      </Box>
      <Box hiddenFrom="md" mt={'lg'}>
        <BucketsCardStack
          buckets={data}
          pendingBuckets={pendingBuckets ?? []}
          isReadOnly={isReadOnly}
        />
      </Box>
    </>
  );
};
