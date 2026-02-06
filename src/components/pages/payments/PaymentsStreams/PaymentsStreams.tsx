import { Stack, Text } from '@mantine/core';
import { Activity, type JSX, useEffect, useMemo, useState } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PageLoader } from '@/components/PageLoader';
import { PaginationBar } from '@/components/PaginationBar';
import { PaymentStreamCard } from '@/components/pages/payments/PaymentsStreams/PaymentStreamCard';
import { usePaymentsStreams } from '@/hooks/dataHaven/msp/useDhSdk';
import { useProviderMetadata } from '@/hooks/payments/useProviderMetadata';
import { aggregatePaymentStreams } from '@/utils/provider';

const INITIAL_PAGE_SIZE = 5;

export const PaymentsStreams = (): JSX.Element => {
  const { data, isLoading } = usePaymentsStreams();
  const streams = data?.streams ?? [];
  const aggregatedStreams = useMemo(
    () => aggregatePaymentStreams(streams),
    [streams],
  );
  const { providers, isLoading: isLoadingMetadata } =
    useProviderMetadata(streams);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(INITIAL_PAGE_SIZE);
  const totalPages = Math.max(
    1,
    Math.ceil(aggregatedStreams.length / pageSize),
  );

  useEffect(() => {
    if (page > totalPages) {
      setPage(1);
    }
  }, [page, totalPages]);

  const startIndex = (page - 1) * pageSize;

  const pagedStreams = useMemo(() => {
    const end = startIndex + pageSize;
    return aggregatedStreams.slice(startIndex, end);
  }, [aggregatedStreams, startIndex, pageSize]);

  const streamCards = useMemo(() => {
    return pagedStreams.map((stream, index) => (
      <PaymentStreamCard
        key={`${stream.provider}-${startIndex + index}`}
        stream={stream}
        index={startIndex + index + 1}
        providerMetadata={providers[stream.provider]}
        isLoadingMetadata={isLoadingMetadata}
      />
    ));
  }, [pagedStreams, startIndex, providers, isLoadingMetadata]);

  const isEmpty = !isLoading && aggregatedStreams.length === 0;

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setPage(1);
  };

  return (
    <Stack>
      <Text fw={600} size="lg">
        Payment Streams
      </Text>
      <Activity mode={isLoading ? 'visible' : 'hidden'}>
        <PageLoader />
      </Activity>
      <Activity mode={!isLoading ? 'visible' : 'hidden'}>
        {isEmpty ? (
          <NoRecordsFound label="No payment streams found" />
        ) : (
          <>
            {streamCards}
            <PaginationBar
              totalItems={aggregatedStreams.length}
              page={page}
              pageSize={pageSize}
              onPageChange={setPage}
              onPageSizeChange={handlePageSizeChange}
            />
          </>
        )}
      </Activity>
    </Stack>
  );
};
