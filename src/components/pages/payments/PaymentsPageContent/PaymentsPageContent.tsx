'use client';

import { Grid } from '@mantine/core';
import type { JSX } from 'react';
import { BalanceCard } from './BalanceCard/BalanceCard';
import { DepletionEstimationCard } from './DepletionEstimationCard/DepletionEstimationCard';

export const PaymentsPageContent = (): JSX.Element => {
  return (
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
    </Grid>
  );
};
