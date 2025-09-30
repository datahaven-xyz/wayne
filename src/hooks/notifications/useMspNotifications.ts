import { type ReactNode, useCallback, useMemo } from 'react';
import { useDappNotifications } from '@/hooks/notifications/useNotifications';

export enum MSP_ACTIONS {
  UPLOAD_FILE = 'Upload File',
  DOWNLOAD_FILE = 'Download File',
  DELETE_FILE = 'Delete File',
}

interface MspNotification {
  action: MSP_ACTIONS;
  message: string | undefined | ReactNode;
}

export const useMspNotifications = () => {
  const { showNotification } = useDappNotifications();

  const successNotification = useCallback(
    ({ action, message }: MspNotification): void => {
      showNotification({
        title: action.toUpperCase(),
        message,
        color: 'green',
      });
    },
    [showNotification],
  );

  return useMemo(() => ({ successNotification }), [successNotification]);
};
