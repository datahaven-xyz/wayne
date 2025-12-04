'use client';

import {
  BackgroundImage,
  Box,
  Card,
  Group,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import { ClearSiteDataButton } from '@/components/ClearSiteDataButton';
import { ConnectButton } from '@/components/ConnectButton';
import { Logo } from '@/components/Logo';
import { MaintenanceBanner } from '@/components/MaintenanceBanner/MaintenanceBanner';
import { MspSignInButton } from '@/components/MspSignInButton';
import { MspStatus } from '@/components/MspStatus';
import { SelectedChainButtons } from '@/components/SelectChain/SelectChainButtons';
import { env } from '@/env.mjs';
import { formatDate } from '@/utils/date/date';
import styles from './SignInPage.module.css';

export const SignInPage = (): JSX.Element => {
  const [formattedDate, setFormattedDate] = useState<string | null>(null);

  useEffect(() => {
    if (env.NEXT_PUBLIC_DEPLOY_DATE) {
      setFormattedDate(formatDate(new Date(env.NEXT_PUBLIC_DEPLOY_DATE)));
    }
  }, []);

  return (
    <BackgroundImage
      src="/images/bruce-computer-writing.png"
      style={{
        width: '100dvw',
        height: '100dvh',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Group
        justify="center"
        pt="md"
        style={{ position: 'absolute', top: 0, width: '100%' }}
      >
        <Card
          p={0}
          style={{
            width: 'fit-content',
            height: 'max-content',
          }}
        >
          <SelectedChainButtons />
        </Card>
      </Group>

      <Box className={styles.signInContainer}>
        <Card
          style={{
            width: 'fit-content',
            height: 'max-content',
            backgroundColor: 'var(--mantine-color-other-background-color)',
          }}
        >
          <Stack gap="xl" align="center" justify="center">
            <Box className={styles.logo}>
              <Logo />
            </Box>
            <Stack gap="md" align="center">
              <Title order={1} ta="center">
                Welcome to DataHaven
              </Title>
              <MaintenanceBanner />
              <Text c="dimmed" ta="center" size="lg">
                Connect your wallet to get started
              </Text>
              <ConnectButton showDesktopLayout />
              <MspSignInButton />
            </Stack>
            <MspStatus />
            <ClearSiteDataButton />
          </Stack>
        </Card>
      </Box>

      {formattedDate && (
        <Group
          justify="center"
          pb="md"
          style={{ position: 'absolute', bottom: 0, width: '100%' }}
        >
          <Card
            p="xs"
            style={{
              backgroundColor: 'var(--mantine-color-other-background-color)',
            }}
          >
            <Text size="sm" c="dimmed">
              Deployed on {formattedDate}
            </Text>
          </Card>
        </Group>
      )}
    </BackgroundImage>
  );
};
