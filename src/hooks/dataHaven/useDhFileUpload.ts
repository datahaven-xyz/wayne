import type { FileWithPath } from '@mantine/dropzone';
import type { Bucket } from '@storagehub-sdk/msp-client';
import type { Address } from 'viem';
import { useUploadFile } from '@/hooks/dataHaven/msp/useUploadFile';
import { useStorageRequest } from '@/hooks/dataHaven/storageHub/useStorageRequest/useStorageRequest';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';

type ReturnType = {
  createStorageRequest: () => void;
  uploadFile: () => void;
  isStorageRequestSuccess: boolean;
  isUploadSuccess: boolean;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
};

type Props = {
  bucket: Bucket;
  fileLocation: string;
  file: FileWithPath | undefined;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useDhFileUpload({
  bucket,
  fileLocation,
  file,
  onSuccess,
  onError,
}: Props): ReturnType {
  const { successNotification, errorNotification } = useMspNotifications();

  // FIXME: there is some weird thing going on here with the bucketId
  const bucketIdWith0x = bucket.bucketId.startsWith('0x')
    ? bucket.bucketId
    : (`0x${bucket.bucketId}` as Address);

  const {
    createStorageRequest,
    isSuccess: isStorageRequestSuccess,
    isLoading: isStorageRequestLoading,
    isError: isStorageRequestError,
    error: storageRequestError,
  } = useStorageRequest({
    bucketId: bucketIdWith0x as Address,
    fileLocation,
    file: file,
    onSuccess: () => {
      // uploadFile();
    },
  });

  const {
    uploadFile,
    isSuccess: isUploadSuccess,
    isLoading: isUploadLoading,
    isError: isUploadError,
    error: uploadError,
  } = useUploadFile({
    bucketId: bucketIdWith0x as Address,
    fileLocation,
    file: file,
    onSuccess: () => {
      successNotification({
        action: MSP_ACTIONS.UPLOAD_FILE,
        message: 'File uploaded successfully',
      });
      close();
    },
    onError: (error: Error) => {
      errorNotification({
        action: MSP_ACTIONS.UPLOAD_FILE,
        message: error.message,
      });
    },
  });

  const isLoading = isStorageRequestLoading || isUploadLoading;
  const isError = isStorageRequestError || isUploadError;
  const error = storageRequestError || uploadError;

  return {
    createStorageRequest,
    uploadFile,
    isStorageRequestSuccess,
    isUploadSuccess,
    isLoading,
    isError,
    error,
  };
}
