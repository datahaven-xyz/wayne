import { Stack, Title } from '@mantine/core';
import { type JSX, useMemo } from 'react';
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

  return (
    <Stack>
      <Title order={2}>Payment Streams</Title>
      {isLoading ? <PageLoader /> : streamCards}
    </Stack>
  );
};
