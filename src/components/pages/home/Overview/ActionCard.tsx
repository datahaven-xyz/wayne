'use client';

import { Card, Stack, Text, Title, UnstyledButton } from '@mantine/core';
import { useRouter } from 'next/navigation';
import type { JSX } from 'react';

interface ActionCardProps {
  icon: React.ComponentType<{ size?: number; color?: string }>;
  title: string;
  description: string;
  onClick?: () => void;
  href?: string;
}

export function ActionCard({
  icon: Icon,
  title,
  description,
  onClick,
  href,
}: ActionCardProps): JSX.Element {
  const router = useRouter();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (href) {
      if (href.startsWith('http')) {
        window.open(href, '_blank', 'noopener,noreferrer');
      } else {
        router.push(href);
      }
    }
  };

  return (
    <UnstyledButton
      onClick={handleClick}
      style={{ width: '100%', height: '100%' }}
    >
      <Card
        withBorder
        p="md"
        style={{
          height: '100%',
          cursor: 'pointer',
          transition: 'transform 0.2s, box-shadow 0.2s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <Stack gap="sm">
          <Icon size={32} color="var(--mantine-color-dhGreen-9)" />
          <Title order={4} fw={700}>
            {title}
          </Title>
          <Text size="sm" c="dimmed">
            {description}
          </Text>
        </Stack>
      </Card>
    </UnstyledButton>
  );
}
