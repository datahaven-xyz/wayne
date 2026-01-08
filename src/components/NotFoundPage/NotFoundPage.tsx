'use client';

import { Center, Group, Stack, Text, Title } from '@mantine/core';
import { IconCompassOff } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import type { JSX, ReactNode } from 'react';
import { ActionButton } from '@/components/ActionButton';

interface Props {
  title?: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
  children?: ReactNode;
}

export function NotFoundPage({
  title = 'Page not found',
  description = "We couldn't find the resource you were looking for.",
  actionHref,
  actionLabel,
  children,
}: Props): JSX.Element {
  const router = useRouter();

  const handleAction = () => {
    if (actionHref) {
      router.push(actionHref);
    }
  };

  return (
    <Center py={{ base: '4rem', sm: '6rem' }}>
      <Stack align="center" gap="lg" maw={480} w="100%">
        <Group gap="sm" align="center">
          <IconCompassOff size={42} stroke={1.5} />
          <Title order={2}>{title}</Title>
        </Group>
        <Text c="dimmed" ta="center">
          {description}
        </Text>
        {children}
        {actionHref && actionLabel ? (
          <ActionButton onClick={handleAction} miw={{ base: '100%', sm: 220 }}>
            {actionLabel}
          </ActionButton>
        ) : null}
      </Stack>
    </Center>
  );
}
