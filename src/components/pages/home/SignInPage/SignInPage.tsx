import { Container, Stack, Text, Title } from '@mantine/core';
import type { JSX } from 'react';
import { ConnectButton } from '@/components/ConnectButton';

export const SignInPage = (): JSX.Element => {
  return (
    <Container size="xs" py="xl">
      <Stack
        gap="xl"
        align="center"
        justify="center"
        style={{ minHeight: '100vh' }}
      >
        <Stack gap="md" align="center">
          <Title order={1} ta="center">
            Welcome to DataHaven
          </Title>
          <Text c="dimmed" ta="center" size="lg">
            Connect your wallet to get started
          </Text>
        </Stack>

        <ConnectButton size="lg" />
      </Stack>
    </Container>
  );
};
