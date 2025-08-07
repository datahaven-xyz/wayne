import { BackgroundImage, Card, Stack, Text, Title } from '@mantine/core';
import type { JSX } from 'react';
import { ConnectButton } from '@/components/ConnectButton';
import { Logo } from '@/components/Logo';
import styles from './SignInPage.module.css';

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
      <div className={styles.signInContainer}>
        <Card
          style={{
            width: 'fit-content',
            height: 'max-content',
            backgroundColor: 'var(--mantine-color-other-background-color)',
          }}
        >
          <Stack gap="xl" align="center" justify="center">
            <div className={styles.logo}>
              <Logo width="100%" />
            </div>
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
