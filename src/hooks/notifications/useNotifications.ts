import { showNotification as showMantineNotification } from '@mantine/notifications';

interface Notification {
  title: string;
  message: string;
  color: string;
}

export const useDappNotifications = () => {
  const showNotification = ({
    title,
    message,
    color = 'green',
  }: Notification): void => {
    showMantineNotification({
      title,
      message,
      color,
    });
  };

  return { showNotification };
};
