import { useDebouncedCallback } from '@mantine/hooks';
import type {
  QueryObserverResult,
  RefetchOptions,
} from '@tanstack/react-query';
import { useEffect, useMemo } from 'react';
import { useFileList } from '@/hooks/dataHaven/msp/useFileList';
import type {
  DappFileOrFolder,
  DappFilesAndVirtualFolders,
  DappVirtualFolder,
} from '@/services/mspService/types';
import {
  usePendingFiles,
  useResolvePendingFiles,
} from '@/state/pendingFiles/pendingFiles.hooks';
import { useVirtualFolders } from '@/state/virtualFolders/virtualFolders.hooks';

export function useFilesAndFolders(
  bucketId: string,
  path?: string,
): {
  files: DappFilesAndVirtualFolders[];
  isLoading: boolean;
  refetch: (
    options?: RefetchOptions,
  ) => Promise<QueryObserverResult<DappFileOrFolder[], Error>>;
} {
  const { data: files, isLoading, refetch } = useFileList(bucketId, path);
  const virtualFolders = useVirtualFolders(bucketId, path);
  const pendingFiles = usePendingFiles();
  const resolvePendingFiles = useResolvePendingFiles();

  const filesAndVirtualFolders = useMemo(() => {
    const mapped = virtualFolders.map<DappVirtualFolder>((folder) => ({
      name: folder,
      type: 'virtual-folder' as const,
    }));
    return [...mapped, ...(files ?? []), ...(pendingFiles ?? [])];
  }, [files, virtualFolders, pendingFiles]);

  const refetchAfterTimeout = useDebouncedCallback(() => refetch(), 15_000);

  useEffect(() => {
    if (pendingFiles) {
      refetchAfterTimeout();
    }
  }, [pendingFiles, refetchAfterTimeout]);

  useEffect(() => {
    resolvePendingFiles(files ?? []);
  }, [files, resolvePendingFiles]);

  return { files: filesAndVirtualFolders, isLoading, refetch };
}
