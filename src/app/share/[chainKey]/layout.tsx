'use client';

import { Box, Container, Group } from '@mantine/core';
import type { JSX, ReactNode } from 'react';
import { Logo } from '@/components/Logo';
import { useIsDark } from '@/hooks/theme/useIsDark';
import bgImage from '@/images/background.png';
import darkBgImage from '@/images/background-dark.png';
import styles from './layout.module.css';

interface Props {
  children: ReactNode;
}

export default function ShareChainLayout({ children }: Props): JSX.Element {
  const isDarkMode = useIsDark();
  const backgroundImage = isDarkMode ? darkBgImage.src : bgImage.src;
  const backgroundSize = isDarkMode ? '100vw 70%' : '100vw 50%';

  return (
    <Box
      className={styles.backgroundContainer}
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center bottom',
        backgroundSize,
      }}
    >
      <Group justify="center" p="md" className={styles.header}>
        <Box className={styles.logo}>
          <Logo />
        </Box>
      </Group>

      <Container px="xs" className={styles.contentContainer}>
        {children}
      </Container>
    </Box>
  );
}
