import { BackgroundImage, Card, Stack, Text, Title } from '@mantine/core';
import type { JSX } from 'react';
import { ConnectButton } from '@/components/ConnectButton';
import { Logo } from '@/components/Logo';

export const SignInPage = (): JSX.Element => {
  // Remove the unused openConnect variable since it's commented out
  // const { openConnect } = useWallet();

  // useEffect(() => {
  //   openConnect();
  // }, [openConnect]);

  return (
    <BackgroundImage
      src="/images/bruce-computer-writing.png"
      style={{ width: '100vw', height: '100vh' }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          height: '100vh',
          paddingLeft: '10%', // This positions it in the left half, closer to center
        }}
      >
        <Card
          style={{
            width: 'fit-content',
            height: 'max-content',
            backgroundColor: 'var(--mantine-color-other-background-color)',
          }}
        >
          <Stack gap="xl" align="center" justify="center">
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
      </div>
    </BackgroundImage>
  );
};
