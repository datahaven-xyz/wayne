import { showNotification as showMantineNotification } from '@mantine/notifications';
import { type ReactNode, useCallback } from 'react';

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
        message,
        color,
      });
    },
    [],
  );

  return { showNotification };
};
