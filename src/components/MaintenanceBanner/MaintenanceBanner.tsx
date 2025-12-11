'use client';

import { Alert, Container } from '@mantine/core';
import { IconAlertTriangle } from '@tabler/icons-react';
import type { JSX } from 'react';
import { useChainConfig } from '@/hooks/useChainConfig';
import { useMaintenanceMode } from '@/state/maintenance/maintenance.hooks';

export function MaintenanceBanner(): JSX.Element | null {
  const isMaintenanceMode = useMaintenanceMode();
  const { name } = useChainConfig();

  if (!isMaintenanceMode) {
    return null;
  }

  return (
    <Container size="xl" pt="md" px="md">
      <Alert
        icon={<IconAlertTriangle size={20} />}
        title="Scheduled Maintenance"
        color="red"
        radius="lg"
        styles={{
          root: {
            padding: 'var(--mantine-spacing-sm)',
          },
          message: {
            marginTop: 0,
          },
        }}
      >
        🚧 {name} Undergoing Major Infrastructure Upgrade
      </Alert>
    </Container>
  );
}
