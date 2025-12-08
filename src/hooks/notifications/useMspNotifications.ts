import { type ReactNode, useCallback, useMemo } from 'react';
import {
  NOTIFICATION_COLORS,
  useDappNotifications,
} from '@/hooks/notifications/useNotifications';
import { mapErrorMessage } from '@/utils/errorMessage';

export enum MSP_ACTIONS {
  FILE_LIST = 'File List',
  FILE_UPLOAD = 'File Upload',
  FILE_DOWNLOAD = 'File Download',
  FILE_DELETE = 'File Deletion',
  AUTH = 'MSP Authentication',
  CREATE_BUCKET = 'Create Bucket',
  DELETE_BUCKET = 'Delete Bucket',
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
        message: mapErrorMessage(message),
        color: NOTIFICATION_COLORS.SUCCESS,
      });
    },
    [showNotification],
  );

  const errorNotification = useCallback(
    ({ action, message }: MspNotification): void => {
      showNotification({
        title: action.toUpperCase(),
        message: mapErrorMessage(message),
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
