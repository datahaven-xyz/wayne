'use client';

import { Divider, Grid, Text } from '@mantine/core';
import type { JSX } from 'react';
import { openAddFundsModal } from '@/components/modals/AddFundsModal/AddFundsModal';
import { PaymentsStreams } from '@/components/pages/payments/PaymentsStreams';
import { BalanceCard } from './BalanceCard/BalanceCard';
import { DailyUsageSection } from './DailyUsageChart/dailyUsageChart';
import { DepletionEstimationCard } from './DepletionEstimationCard/DepletionEstimationCard';
import { PaymentHistoryTable } from './PaymentHistoryTable/PaymentHistoryTable';

export const PaymentsPageContent = (): JSX.Element => {
  const onAddFundsClick = () =>
    openAddFundsModal({
      tokenSymbol: '$HAVE',
      defaultAmount: '0',
      usdPerToken: 1,
      onTransfer: () => {},
    });

  return (
    <>
      <PaymentsStreams />

      <Divider my="xl" />
      <Text fz="h1" ta="center">
        MOCKED STUFF
      </Text>
      <Grid gutter="xl">
        <Grid.Col span={{ base: 12, md: 6 }}>
          <BalanceCard
            tokenSymbol="$HAVE"
            inContract={{ label: 'In Contract', amount: 400.25, fiatUSD: 60 }}
            inWallet={{ label: 'In Contract', amount: 50, fiatUSD: 10 }}
          />
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 6 }}>
          <DepletionEstimationCard estimatedDate="2025-09-20" />
        </Grid.Col>

        <Grid.Col span={12}>
          <DailyUsageSection
            tokenSymbol="$HAVE"
            onAddClick={() => onAddFundsClick()}
            data={[
              { date: '2025-03-22', value: 115 },
              { date: '2025-03-23', value: 60 },
              { date: '2025-03-24', value: 80 },
              { date: '2025-03-25', value: 65 },
              { date: '2025-03-26', value: 45 },
              { date: '2025-03-28', value: 125 },
              { date: '2025-03-29', value: 85 },
            ]}
          />
        </Grid.Col>
        <Grid.Col span={12}>
          <PaymentHistoryTable />
        </Grid.Col>
      </Grid>
    </>
  );
};
