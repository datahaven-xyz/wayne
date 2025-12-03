import { Stack } from '@mantine/core';
import { type JSX, useMemo } from 'react';
import { NoRecordsFound } from '@/components/NoRecordsFound';
import { PageLoader } from '@/components/PageLoader';
import { PaymentStreamCard } from '@/components/pages/payments/PaymentsStreams/PaymentStreamCard';
import { usePaymentsStreams } from '@/hooks/dataHaven/msp/useDhSdk';

export const PaymentsStreams = (): JSX.Element => {
  const { data, isLoading } = usePaymentsStreams();

  const streamCards = useMemo(() => {
    return data?.streams.map((stream, index) => (
      <PaymentStreamCard
        key={stream.provider}
        stream={stream}
        index={index + 1}
      />
    ));
  }, [data?.streams]);

  if (isLoading) {
    return <PageLoader />;
  }

  const isEmpty = !isLoading && !data?.streams.length;

  return (
    <Stack>
      {isEmpty ? (
        <NoRecordsFound label="No payment streams found" />
      ) : (
        streamCards
      )}
    </Stack>
  );
};
