'use client';

import { Card, Grid, Stack, Text, Title, UnstyledButton } from '@mantine/core';
import {
  IconBolt,
  IconBook,
  IconBrandMinecraft,
  IconLink,
  IconLock,
  IconShare,
  IconShield,
  IconWallet,
} from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { MainTitle } from '@/components/MainTitle';
import { openCreateBucketModal } from '@/components/modals/CreateBucketModal';

interface ActionCardProps {
  icon: React.ComponentType<{ size?: number; color?: string }>;
  title: string;
  description: string;
  onClick?: () => void;
  href?: string;
}

function ActionCard({
  icon: Icon,
  title,
  description,
  onClick,
  href,
}: ActionCardProps): JSX.Element {
  const router = useRouter();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (href) {
      if (href.startsWith('http')) {
        window.open(href, '_blank', 'noopener,noreferrer');
      } else {
        router.push(href);
      }
    }
  };

  return (
    <UnstyledButton onClick={handleClick} style={{ width: '100%' }}>
      <Card
        withBorder
        p="md"
        style={{
          height: '100%',
          cursor: 'pointer',
          transition: 'transform 0.2s, box-shadow 0.2s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <Stack gap="sm">
          <Icon size={32} color="var(--mantine-color-dhGreen-9)" />
          <Title order={4} fw={700}>
            {title}
          </Title>
          <Text size="sm" c="dimmed">
            {description}
          </Text>
        </Stack>
      </Card>
    </UnstyledButton>
  );
}

export const Overview = (): JSX.Element => {
  const quickActions = [
    {
      icon: IconBrandMinecraft,
      title: 'Create Bucket',
      description: 'Set up a new storage bucket for your files',
      onClick: () => openCreateBucketModal(),
    },
    {
      icon: IconBook,
      title: 'Check Docs',
      description: 'Read documentation and learn how to use DataHaven',
      href: 'https://docs.datahaven.network',
    },
    {
      icon: IconLink,
      title: 'Get Testnet Tokens',
      description: 'Claim tokens to start testing storage',
      href: 'https://apps.datahaven.xyz/faucet',
    },
  ];

  const features = [
    {
      icon: IconWallet,
      title: 'Log In Your Way, No Wallet Required',
      description:
        'Get started in seconds with Google, X, Discord, or GitHub. DataHaven quietly sets up a secure onchain wallet for you with zero setup pain.',
    },
    {
      icon: IconBrandMinecraft,
      title: 'Buckets That Work Like Drives',
      description:
        'Create personal drives with decentralized power. Private or public, organize with ease using folders and drag-and-drop. All uploads are chunked, verified, and tamper-proof.',
    },
    {
      icon: IconBolt,
      title: 'Pay as You Go (Literally)',
      description:
        'Streaming payments mean you only pay for what you use. No subscriptions, no surprises. Track your balance and auto top-up keeps your storage running.',
    },
    {
      icon: IconShield,
      title: 'Built for Privacy, Tuned for Speed',
      description:
        'Verifiable and tamper-proof files anchored onchain. Private by default with instant previews and snappy uploads. Cloud convenience minus the compromises.',
    },
    {
      icon: IconShare,
      title: 'Share on Your Terms',
      description:
        'Create view links with expiry dates or passwords. Allow secure uploads from anyone. Revoke any link, any time. You decide who sees your data.',
    },
    {
      icon: IconLock,
      title: 'End-to-End Encrypted',
      description:
        "Your data is encrypted before it leaves your device. Storage providers can't see your files. Only you hold the keys to your digital vault.",
    },
  ];

  return (
    <Stack gap="xl">
      <Stack gap="md">
        <MainTitle title="Overview" tooltip="Overview" />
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
        {features.map((feature) => (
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
