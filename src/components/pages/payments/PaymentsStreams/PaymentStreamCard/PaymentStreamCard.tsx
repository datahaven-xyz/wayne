import { Card, Divider } from '@mantine/core';
import { Activity, type JSX } from 'react';
import type { DappPaymentStream } from '@/services/mspService/types';
import { BspDetails } from './BspDetails';
import { MspDetails } from './MspDetails';
import { ProviderHeader } from './ProviderHeader';
import { StreamStats } from './StreamStats';

interface Props {
  stream: DappPaymentStream;
  count: number;
}

export function PaymentStreamCard({ stream, count }: Props): JSX.Element {
  const isMsp = stream.providerType === 'msp';

  return (
    <Card withBorder radius="lg" p={0} shadow="sm">
      <ProviderHeader
        providerType={stream.providerType}
        providerAddress={stream.provider}
        count={count}
      />

      <StreamStats
        totalAmountPaid={stream.totalAmountPaid}
        costPerTick={stream.costPerTick}
      />

      <Divider mt={'sm'} />

      <Activity mode={isMsp ? 'visible' : 'hidden'}>
        <MspDetails providerId={stream.provider} />
      </Activity>
      <Activity mode={!isMsp ? 'visible' : 'hidden'}>
        <BspDetails providerId={stream.provider} />
      </Activity>
    </Card>
  );
}
