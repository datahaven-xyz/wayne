'use client';

import { Alert } from '@mantine/core';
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
    <Alert
      icon={<IconAlertTriangle size={20} />}
      title="Scheduled Maintenance"
      color="red"
      radius="lg"
      // radius={0}
      // styles={{
      //   root: {
      //     borderBottom: '1px solid var(--mantine-color-yellow-4)',
      //   },
      // }}
    >
      🚧 {name} Undergoing Major Infrastructure Upgrade
    </Alert>
  );
}
