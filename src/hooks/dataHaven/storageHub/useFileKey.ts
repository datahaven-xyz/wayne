'use client';

import type { FileWithPath } from '@mantine/dropzone';
import { useQuery } from '@tanstack/react-query';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { getFileKeyAsync } from '@/services/filesService/filesAsyncService';
import type { HexString } from '@/types/hex';

interface Props {
  file: FileWithPath | undefined;
  bucketId: HexString;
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

export function useFileKey({
  file,
  bucketId,
  fileLocation,
  enabled,
}: Props): UseFileKeyResult {
  const { address } = useWallet();

  const isReady = !!address && !!bucketId && !!fileLocation && !!file;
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
