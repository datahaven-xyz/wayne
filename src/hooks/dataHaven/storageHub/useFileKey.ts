'use client';

import type { FileWithPath } from '@mantine/dropzone';
import type { HexString } from '@polkadot/util/types';
import { useQuery } from '@tanstack/react-query';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { getFileKeyAsync } from '@/services/filesService/filesAsyncService';

interface Props {
  file: FileWithPath | undefined;
  bucketId: string;
  fileLocation: string;
  enabled?: boolean;
}

type UseFileKeyResult = {
  fileKey: HexString | undefined;
  isError: boolean;
  error: Error | null;
  isLoading: boolean;
  refetch: () => Promise<unknown>;
};

export const MAX_INLINE_FILE_KEY_SIZE = 25 * 1024 * 1024;

export function useFileKey({
  file,
  bucketId,
  fileLocation,
  enabled,
}: Props): UseFileKeyResult {
  const { address } = useWallet();

  const isFileValid = file?.size && file.size <= MAX_INLINE_FILE_KEY_SIZE;
  const isReady = !!address && !!bucketId && !!fileLocation && isFileValid;
  const isEnabled = enabled ?? isReady;

  const {
    data: fileKey,
    isError,
    error,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['useFileKey', file?.path, bucketId, fileLocation],
    queryFn: async () => {
      if (!file) throw new Error('File not found');
      if (!address) throw new Error('Address not found');
      if (!bucketId) throw new Error('Bucket id not found');
      if (!fileLocation) throw new Error('File location not found');

      return await getFileKeyAsync({
        file,
        address,
        bucketId,
        fileLocation,
      });
    },
    enabled: Boolean(isEnabled && isReady),
  });

  return {
    fileKey,
    isError,
    error,
    isLoading,
    refetch,
  };
}
