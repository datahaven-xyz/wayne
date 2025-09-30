import { type ReactNode, useCallback, useMemo } from 'react';
import { useDappNotifications } from '@/hooks/notifications/useNotifications';

export enum MSP_ACTIONS {
  UPLOAD_FILE = 'uploadFile',
  DOWNLOAD_FILE = 'downloadFile',
  DELETE_FILE = 'deleteFile',
  CREATE_BUCKET = 'createBucket',
  DELETE_BUCKET = 'deleteBucket',
  CREATE_PREPOSITION = 'createPreposition',
  DELETE_PREPOSITION = 'deletePreposition',
}

interface MspNotification {
  title: string;
  message: string | undefined | ReactNode;
  color?: string;
}

export const useMspNotifications = () => {
  const { showNotification } = useDappNotifications();

  const successNotification = useCallback(
    ({ title, message, color = 'green' }: MspNotification): void => {
      showNotification({
        title,
        message,
        color,
      });
    },
    [showNotification],
  );

  return useMemo(() => ({ successNotification }), [successNotification]);
};
