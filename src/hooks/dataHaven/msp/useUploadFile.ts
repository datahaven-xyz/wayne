import type { FileWithPath } from '@mantine/dropzone';
import { useMutation } from '@tanstack/react-query';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useFileListInvalidate } from '@/hooks/dataHaven/msp/useFileList';
import { useMspClient } from '@/hooks/dataHaven/msp/useMspClient';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import { printMspError } from '@/services/mspService/mspError.utils';
import { useIsTokenValid } from '@/state/tokens';
import { useRemoveVirtualFolder } from '@/state/virtualFolders/virtualFolders.hooks';
import type { HexString } from '@/types/hex';

const prefix = '[useUploadFile]';

export function useUploadFile({
  file,
  fileKey,
  fingerprint,
  bucketId,
  fileLocation,
  onMutate,
  onSuccess,
  onError,
}: {
  file: FileWithPath | undefined;
  fileKey: HexString | undefined;
  fingerprint: HexString | undefined;
  bucketId: HexString;
  fileLocation: string;
  onMutate?: () => void;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}) {
  const { successNotification, errorNotification } = useMspNotifications();
  const invalidateFileList = useFileListInvalidate();
  const service = useMspClient();
  const { address } = useWallet();

  const isMspAuthValid = useIsTokenValid();
  const isDisabled = !service || !address || !bucketId;

  const cleanVirtualFolder = useRemoveVirtualFolder(bucketId, fileLocation);

  const { mutate, data, isPending, isSuccess, isError, error, ...rest } =
    useMutation({
      // retry: 5,
      // retryDelay: 5000,
      mutationFn: async () => {
        console.log(
          '\x1b[34m████████████████████▓▓▒▒░ useUploadFile.ts:49 ░▒▒▓▓████████████████████\x1b[0m',
        );
        // ! @Rihyx: added delay instead of retry to weird behavior with file upload (with SDK 0.5.0 retries were not working for me)
        // await new Promise((resolve) => setTimeout(resolve, 6000));
        if (!service) throw new Error(`${prefix} MSP client not ready`);
        if (!isMspAuthValid)
          throw new Error(`${prefix} MSP authentication is not valid`);
        if (!address) throw new Error(`${prefix} Address not ready`);
        if (!bucketId) throw new Error(`${prefix} Bucket id not ready`);
        if (!file) throw new Error(`${prefix} File not ready`);
        if (!fileKey) throw new Error(`${prefix} File key not ready`);
        if (!fingerprint) throw new Error(`${prefix} Fingerprint not ready`);

        const uploadResponse = await service.uploadFile({
          file,
          bucketId,
          fileKey,
          fingerprint,
          address: address as HexString,
          fileLocation,
        });

        return uploadResponse;
      },
      onMutate() {
        onMutate?.();
      },
      onSuccess: (_data) => {
        successNotification({
          action: MSP_ACTIONS.fileUpload,
          message: 'File uploaded successfully',
        });
        cleanVirtualFolder();
        onSuccess?.();
        invalidateFileList();
      },
      onError: (error) => {
        printMspError(error, `❌ ${prefix} Upload file failed`);
        errorNotification({
          action: MSP_ACTIONS.fileUpload,
          message: error.message,
        });
        onError?.(error);
      },
    });

  return {
    data,
    uploadFile: mutate,
    isLoading: isPending,
    isError,
    error,
    isSuccess,
    isDisabled,
    ...rest,
  };
}
