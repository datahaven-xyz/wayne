import { showNotification as showMantineNotification } from '@mantine/notifications';
import { type ReactNode, useCallback } from 'react';
import { mapErrorMessage } from '@/utils/errorMessage';

export const NOTIFICATION_COLORS = {
  SUBMITTED: 'var(--mantine-color-other-dhLightBlue)',
  SUCCESS: 'var(--mantine-primary-color-9)',
  ERROR: 'var(--mantine-color-red-9)',
} as const;

export type NOTIFICATION_COLORS =
  (typeof NOTIFICATION_COLORS)[keyof typeof NOTIFICATION_COLORS];

interface Notification {
  title: string;
  message: string | undefined | ReactNode;
  color: string;
}

export const useDappNotifications = () => {
  const showNotification = useCallback(
    ({ title, message, color = 'green' }: Notification): void => {
      showMantineNotification({
        title,
        message: mapErrorMessage(message),
        color,
      });
    },
    [],
  );

  return { showNotification };
};
