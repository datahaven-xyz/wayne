'use client';

import { Group, Skeleton, Stack, Text } from '@mantine/core';
import { IconCircleFilled, IconX } from '@tabler/icons-react';
import { type JSX, useEffect } from 'react';
import { useMspHealth, useMspInfo } from '@/hooks/dataHaven/msp/useDhSdk';
import { useChainConfig } from '@/hooks/useChainConfig';

export const MspStatus = (): JSX.Element => {
  const { mspUrl } = useChainConfig();
  const { data: info } = useMspInfo();
  const {
    data: health,
    isLoading: isLoadingHealth,
    isPending: isPendingHealth,
  } = useMspHealth();
  const isHealthy = health?.status === 'healthy';
  const loader = <Skeleton height={20} width={100} />;
  const statusIcon =
    isLoadingHealth || isPendingHealth ? null : isHealthy ? (
      <IconCircleFilled size={20} color="green" />
    ) : (
      <IconX size={20} color="red" />
    );

  useEffect(() => {
    if (info) {
      console.log('MSP Info = ', info);
    }
  }, [info]);

  return (
    <Stack gap="xs" align="center">
      <Text>Main Storage Provider:</Text>
      <Text>{mspUrl}</Text>
      <Group gap="xs">
        <Text>Status: </Text>
        {isLoadingHealth || isPendingHealth ? (
          loader
        ) : (
          <Text>{health?.status}</Text>
        )}
        {statusIcon}
      </Group>
    </Stack>
  );
};
