import type { FileWithPath } from '@mantine/dropzone';
import type { Address } from 'viem';
import { useUploadFile } from '@/hooks/dataHaven/msp/useUploadFile';
import { useStorageRequest } from '@/hooks/dataHaven/storageHub/useStorageRequest/useStorageRequest';
import type { DappBucket } from '@/services/mspService/types';

type ReturnType = {
  createStorageRequest: () => void;
  uploadFile: () => void;
  isStorageRequestSuccess: boolean;
  isStorageRequestExists: boolean;
  isUploadSuccess: boolean;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
};

type Props = {
  bucket: DappBucket;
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
  // FIXME: there is some weird thing going on here with the bucketId
  const bucketIdWith0x = bucket.bucketId.startsWith('0x')
    ? bucket.bucketId
    : (`0x${bucket.bucketId}` as Address);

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
      onSuccess?.();
    },
    onError: (error: Error) => {
      onError?.(error);
    },
  });

  const {
    exists: isStorageRequestExists,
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
      if (!isUploadLoading && !isUploadSuccess && !isUploadError) {
        uploadFile();
      }
    },
  });

  const isLoading = isStorageRequestLoading || isUploadLoading;
  const isError = isStorageRequestError || isUploadError;
  const error = storageRequestError || uploadError;

  return {
    createStorageRequest,
    uploadFile,
    isStorageRequestSuccess,
    isStorageRequestExists: isStorageRequestExists ?? false,
    isUploadSuccess,
    isLoading,
    isError,
    error,
  };
}
