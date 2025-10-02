import { type ReactNode, useCallback, useMemo } from 'react';
import {
  NOTIFICATION_COLORS,
  useDappNotifications,
} from '@/hooks/notifications/useNotifications';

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
        color: NOTIFICATION_COLORS.SUCCESS,
      });
    },
    [showNotification],
  );

  const errorNotification = useCallback(
    ({ action, message }: MspNotification): void => {
      showNotification({
        title: action.toUpperCase(),
        message,
        color: NOTIFICATION_COLORS.ERROR,
      });
    },
    [showNotification],
  );

  return useMemo(
    () => ({ successNotification, errorNotification }),
    [successNotification, errorNotification],
  );
};
