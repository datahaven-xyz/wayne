'use client';

import { BackgroundImage, Box, Card, Container, Group } from '@mantine/core';
import type { JSX, ReactNode } from 'react';
import { Logo } from '@/components/Logo';
import styles from './layout.module.css';

interface Props {
  children: ReactNode;
}

export default function ShareChainLayout({ children }: Props): JSX.Element {
  return (
    <BackgroundImage
      src="/images/bruce-computer-writing.png"
      className={styles.backgroundContainer}
    >
      <Group justify="space-between" p="md" className={styles.header}>
        <Card
          p="xs"
          style={{
            width: 'fit-content',
            backgroundColor: 'var(--mantine-color-other-background-color)',
          }}
        >
          <Box className={styles.logo}>
            <Logo />
          </Box>
        </Card>
      </Group>

      <Container className={styles.contentContainer}>
        <Card m={'xs'} p="lg">
          {children}
        </Card>
      </Container>
    </BackgroundImage>
  );
}
