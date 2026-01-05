'use client';

import { Card, Grid, Stack, Text, Title } from '@mantine/core';
import {
  IconBook,
  IconBrandMinecraft,
  IconUserDollar,
} from '@tabler/icons-react';
import { type JSX, useMemo } from 'react';
import { MainTitle } from '@/components/MainTitle';
import { FEATURES } from '@/components/pages/home/Overview/constants';
import { PageKeys } from '@/config/pages.config';
import { useMspStats } from '@/hooks/dataHaven/msp/useDhSdk';
import { useChainConfig } from '@/hooks/useChainConfig';
import { ActionCard } from './ActionCard';
import { StatsHighlights } from './StatsHighlights';

export const Overview = (): JSX.Element => {
  const { key } = useChainConfig();
  const { data: stats, isLoading: isStatsLoading } = useMspStats();
  const quickActions = useMemo(() => {
    return [
      {
        icon: IconBrandMinecraft,
        title: 'Create Bucket',
        description: 'Set up a new storage bucket for your files',
        href: `/${key}/${PageKeys.BUCKETS}`,
      },
      {
        icon: IconBook,
        title: 'Check Docs',
        description: 'Read documentation and learn how to use DataHaven',
        href: 'https://docs.datahaven.xyz/',
      },
      {
        icon: IconUserDollar,
        title: 'Get Testnet Tokens',
        description: 'Claim tokens to start testing storage',
        href: 'https://apps.datahaven.xyz/testnet/faucet',
      },
    ];
  }, [key]);

  return (
    <Stack gap="xl">
      <Stack>
        <MainTitle mb={0} title="Overview" tooltip="Overview" />
        <Text>
          DataHaven is a decentralized, AI-first data storage protocol built for
          secure, tamper-proof, and censorship-resistant management of both
          human and AI data, designed to support the next wave of digital
          transformation across Web3, AI, and real world asset (RWA) verticals.
          Its core features include cryptographic integrity, programmability,
          interoperability with Ethereum via EigenLayer's restaking framework,
          and native EVM compatibility, establishing it as a foundation for
          verifiable AI agents, federated learning, and decentralized data
          marketplaces.
        </Text>
      </Stack>

      <StatsHighlights isLoading={isStatsLoading} stats={stats} />

      <Stack gap="md">
        <Title order={2} fw={700}>
          Quick Actions
        </Title>
        <Grid>
          {quickActions.map((action) => (
            <Grid.Col key={action.title} span={{ base: 12, sm: 6, md: 4 }}>
              <ActionCard {...action} />
            </Grid.Col>
          ))}
        </Grid>
      </Stack>

      <Grid>
        {FEATURES.map((feature) => (
          <Grid.Col key={feature.title} span={{ base: 12, sm: 6, md: 4 }}>
            <Card withBorder p="md" style={{ height: '100%' }}>
              <Stack gap="sm">
                <feature.icon
                  size={32}
                  color="var(--mantine-color-dhGreen-9)"
                />
                <Title order={4} fw={700}>
                  {feature.title}
                </Title>
                <Text size="sm" c="dimmed">
                  {feature.description}
                </Text>
              </Stack>
            </Card>
          </Grid.Col>
        ))}
      </Grid>
    </Stack>
  );
};
