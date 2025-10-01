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
}

type UseFileKeyResult = {
  fileKey: H256 | undefined;
  isError: boolean;
  error: Error | null;
};

export function useFileKey({
  file,
  bucketId,
  fileLocation,
}: Props): UseFileKeyResult {
  const { address } = useWallet();
  const { fileManager } = useFileManager({ file });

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

  const enabled = !!fileManager && !!owner && !!bucketIdH256 && !!fileLocation;

  const {
    data: fileKey,
    isError,
    error,
  } = useQuery({
    queryKey: ['useFileKey', file?.path, bucketId, fileLocation],
    queryFn: async () => {
      return await fileManager?.computeFileKey(
        owner!,
        bucketIdH256!,
        fileLocation,
      );
    },
    enabled: enabled,
  });

  return {
    fileKey,
    isError,
    error,
  };
}
