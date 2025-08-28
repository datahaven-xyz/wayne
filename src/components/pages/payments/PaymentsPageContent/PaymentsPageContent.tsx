'use client';
import { Grid } from '@mantine/core';
import type { JSX } from 'react';
import { BalanceCard } from './BalanceCard/BalanceCard';
import { DepletionEstimationCard } from './DepletionEstimationCard/DepletionEstimationCard';

export const PaymentsPageContent = (): JSX.Element => {
  return (
    <Grid gutter={'xl'}>
      <Grid.Col span={6}>
        <BalanceCard />
      </Grid.Col>
      <Grid.Col span={6}>
        <DepletionEstimationCard />
      </Grid.Col>
    </Grid>
  );
};
