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
import { ActionButton } from '@/components/ActionButton';
import { ConnectButton } from '@/components/ConnectButton';
import { Logo } from '@/components/Logo';
import { MspStatus } from '@/components/MspStatus';
import { openAutoChargeInfoModal } from '@/components/modals/AutoChargeInfoModal';
import { SelectedChainButtons } from '@/components/SelectChain/SelectChainButtons';
import styles from './SignInPage.module.css';

export const SignInPage = (): JSX.Element => {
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
            {/* <MspSignInButton /> */}
            <ActionButton onClick={() => openAutoChargeInfoModal()}>
              Sign in with MSP
            </ActionButton>
            <MspStatus />
          </Stack>
        </Card>
      </Box>
    </BackgroundImage>
  );
};
