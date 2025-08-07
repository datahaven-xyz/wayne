import { BackgroundImage, Box, Card, Stack, Text, Title } from '@mantine/core';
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
      // component={Image}
      // alt="Background"
    >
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
              <Logo width="100%" />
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
          </Stack>
        </Card>
      </Box>
    </BackgroundImage>
  );
};
