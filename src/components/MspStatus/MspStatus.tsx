'use client';

import { Group, Skeleton, Stack, Text } from '@mantine/core';
import { IconCircleFilled, IconX } from '@tabler/icons-react';
import type { JSX } from 'react';
import { Address } from '@/components/Address/Address';
import { InfoTooltipIcon } from '@/components/InfoTooltipIcon/InfoTooltipIcon';
import { useMspHealth } from '@/hooks/dataHaven/msp/useDhSdk';
import { useChainConfig } from '@/hooks/useChainConfig';

export const MspStatus = (): JSX.Element => {
  const { mspName, mspId, mspUrl } = useChainConfig();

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

  const infoTooltipLabel = (
    <Stack gap="xs">
      <Group gap="xs" wrap="nowrap">
        <Text>Address: </Text>
        <Address copyable truncate address={mspId} />
      </Group>
      <Group gap="xs" wrap="nowrap" style={{ minWidth: 0 }}>
        <Text>URL: </Text>
        <Address copyable address={mspUrl} />
      </Group>
    </Stack>
  );

  return (
    <Stack gap="xs" align="center">
      <Group gap="xs">
        <Text>{mspName}</Text>
        <InfoTooltipIcon>{infoTooltipLabel}</InfoTooltipIcon>
      </Group>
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
