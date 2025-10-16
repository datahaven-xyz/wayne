'use client';

import {
  BackgroundImage,
  Box,
  Card,
  Group,
  Skeleton,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { IconCircleFilled, IconX } from '@tabler/icons-react';
import { type JSX, useEffect } from 'react';
import { ConnectButton } from '@/components/ConnectButton';
import { Logo } from '@/components/Logo';
import { MspSignInButton } from '@/components/MspSignInButton';
import { SelectedChainButtons } from '@/components/SelectChain/SelectChainButtons';
import { useMspHealth, useMspInfo } from '@/hooks/dataHaven/msp/useDhSdk';
import { useChainConfig } from '@/hooks/useChainConfig';
import styles from './SignInPage.module.css';

export const SignInPage = (): JSX.Element => {
  const {
    data: health,
    isLoading: isLoadingHealth,
    isPending: isPendingHealth,
  } = useMspHealth();
  const { data: info } = useMspInfo();
  const { mspUrl } = useChainConfig();
  const status = health?.status;
  const isHealthy = status === 'healthy';
  const loader = <Skeleton height={20} width={100} />;
  const statusIcon =
    isLoadingHealth || isPendingHealth ? null : isHealthy ? (
      <IconCircleFilled size={20} color="green" />
    ) : (
      <IconX size={20} color="red" />
    );

  useEffect(() => {
    if (info) {
      console.log('MSP Info = ', info);
    }
  }, [info]);

  return (
    <BackgroundImage
      src="/images/bruce-computer-writing.png"
      style={{ width: '100vw', height: '100vh' }}
    >
      <Group justify="center" pt="md">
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
              <Text c="dimmed" ta="center" size="lg">
                Connect your wallet to get started
              </Text>
            </Stack>
            <ConnectButton />
            <MspSignInButton />
            <Stack gap="xs" align="center">
              <Text>Main Storage Provider: {mspUrl}</Text>
              <Group gap="xs">
                <Text>Status: {status ?? loader}</Text>
                {statusIcon}
              </Group>
            </Stack>
          </Stack>
        </Card>
      </Box>
    </BackgroundImage>
  );
};
