import { type ReactNode, useCallback, useMemo } from 'react';
import {
  NOTIFICATION_COLORS,
  useDappNotifications,
} from '@/hooks/notifications/useNotifications';
import { mapErrorMessage } from '@/utils/errorMessage';

export const MSP_ACTIONS = {
  fileList: 'File List',
  fileUpload: 'File Upload',
  submitStorageRequest: 'Storage Request submitted',
  fileDownload: 'File Download',
  fileDelete: 'File Deletion',
  auth: 'MSP Authentication',
  createBucket: 'Create Bucket',
  deleteBucket: 'Delete Bucket',
} as const;

type MspAction = keyof typeof MSP_ACTIONS;
type MspActionLabel = (typeof MSP_ACTIONS)[MspAction];

interface MspNotification {
  action: MspActionLabel;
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
