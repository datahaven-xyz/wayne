'use client';

import type { FileWithPath } from '@mantine/dropzone';
import type { H256 } from '@polkadot/types/interfaces';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useFileManager } from '@/hooks/dataHaven/storageHub/useFileManager';
import { createBucketIdH256, createOwner } from '@/utils/polkadotTypes';

interface Props {
  file: FileWithPath | undefined;
  bucketId: string;
  fileLocation: string;
  enabled?: boolean;
}

type UseFileKeyResult = {
  fileKey: H256 | undefined;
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
  const { fileManager } = useFileManager({ file });

  const fileSizeBytes = file?.size ?? 0;
  const shouldComputeFileKey =
    fileSizeBytes > 0 && fileSizeBytes <= MAX_INLINE_FILE_KEY_SIZE;

  const owner = useMemo(() => {
    if (address) {
      return createOwner(address);
    }
  }, [address]);

  const bucketIdH256 = useMemo(() => {
    if (bucketId) {
      return createBucketIdH256(bucketId);
    }
  }, [bucketId]);

  const isReady =
    !!fileManager &&
    !!owner &&
    !!bucketIdH256 &&
    !!fileLocation &&
    shouldComputeFileKey;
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
      return await fileManager?.computeFileKey(
        owner!,
        bucketIdH256!,
        fileLocation,
      );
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
