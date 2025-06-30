'use client';

import { Stack } from '@mantine/core';
import { InstallPrompt } from './InstallPrompt';
import { PushNotificationManager } from './PushNotificationManager';

export function PWAComponents() {
  return (
    <Stack gap="lg">
      <InstallPrompt />
      <PushNotificationManager />
    </Stack>
  );
}
