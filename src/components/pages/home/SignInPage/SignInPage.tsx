import {
  BackgroundImage,
  Card,
  Container,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { type JSX, useEffect } from 'react';
import { ConnectButton } from '@/components/ConnectButton';
import { Logo } from '@/components/Logo';
import { useWallet } from '@/hooks/wallet/useWallet';

export const SignInPage = (): JSX.Element => {
  const { openConnect } = useWallet();

  useEffect(() => {
    openConnect();
  }, [openConnect]);

  return (
    <BackgroundImage src="/images/background.png">
      <Container size="xs" py="xl">
        <Card>
          <Stack
            gap="xl"
            align="center"
            justify="center"
            style={{ minHeight: '100vh' }}
          >
            <Logo width={400} />
            <Stack gap="md" align="center">
              <Title order={1} ta="center">
                Welcome to DataHaven
              </Title>
              <Text c="dimmed" ta="center" size="lg">
                Connect your wallet to get started
              </Text>
            </Stack>

            <ConnectButton />
          </Stack>
        </Card>
      </Container>
    </BackgroundImage>
  );
};
