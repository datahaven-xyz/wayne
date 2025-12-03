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
import { useMediaQuery } from '@mantine/hooks';
import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import { ClearSiteDataButton } from '@/components/ClearSiteDataButton';
import { ConnectButton } from '@/components/ConnectButton';
import { Logo } from '@/components/Logo';
import { MaintenanceBanner } from '@/components/MaintenanceBanner/MaintenanceBanner';
import { MspStatus } from '@/components/MspStatus';
import { SelectedChainButtons } from '@/components/SelectChain/SelectChainButtons';
import { env } from '@/env.mjs';
import { formatDate } from '@/utils/date/date';
import { isEthereumDefined } from '@/utils/window';
import styles from './SignInPage.module.css';

export const SignInPage = (): JSX.Element => {
  // Returns true if screen width is less than 768px (Mobile)
  const isMobile = useMediaQuery('(max-width: 768px)');
  const isMobileWithoutEthereum = isMobile && !isEthereumDefined();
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
              {isMobileWithoutEthereum && (
                <Text ta="center" size="lg" c="red">
                  We’re still rolling out mobile support, but it won’t be long!
                  In the meantime, connect your wallet on desktop or use your
                  wallet’s browser (like MetaMask browser) to get started.
                </Text>
              )}
              {!isMobileWithoutEthereum && (
                <>
                  <Text c="dimmed" ta="center" size="lg">
                    Connect your wallet to get started
                  </Text>
                  <ConnectButton showDesktopLayout />
                </>
              )}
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
