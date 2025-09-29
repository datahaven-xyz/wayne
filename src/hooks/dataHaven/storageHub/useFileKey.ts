'use client';

import type { FileWithPath } from '@mantine/dropzone';
import { TypeRegistry } from '@polkadot/types';
import type { AccountId20, H256 } from '@polkadot/types/interfaces';
import { useQuery } from '@tanstack/react-query';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useFileManager } from '@/hooks/dataHaven/storageHub/useFileManager';

interface Props {
  file: FileWithPath | undefined;
  bucketId: string;
  fileLocation: string;
}

type Return = {
  fileKey: H256 | undefined;
  isError: boolean;
  error: Error | null;
};

export function useFileKey({ file, bucketId, fileLocation }: Props): Return {
  const { address } = useWallet();
  const { fileManager } = useFileManager({ file });
  const registry = new TypeRegistry();
  const owner = registry.createType('AccountId20', address) as AccountId20;
  const bucketIdH256 = registry.createType('H256', bucketId) as H256;

  const enabled = !!fileManager && !!address && !!bucketId && !!fileLocation;

  const {
    data: fileKey,
    isError,
    error,
  } = useQuery({
    queryKey: ['useFileKey', file?.path, bucketId, fileLocation],
    queryFn: async () =>
      await fileManager?.computeFileKey(owner, bucketIdH256, fileLocation),
    enabled: enabled,
  });

  return {
    fileKey,
    isError,
    error,
  };
}
