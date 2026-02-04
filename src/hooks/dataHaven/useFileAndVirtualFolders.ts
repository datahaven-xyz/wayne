import { useDebouncedCallback } from '@mantine/hooks';
import type {
  QueryObserverResult,
  RefetchOptions,
} from '@tanstack/react-query';
import { useEffect, useMemo } from 'react';
import { useFileList } from '@/hooks/dataHaven/msp/useFileList';
import {
  MSP_ACTIONS,
  useMspNotifications,
} from '@/hooks/notifications/useMspNotifications';
import type {
  DappFileOrFolder,
  DappFilesAndVirtualFolders,
  DappVirtualFolder,
} from '@/services/mspService/types';
import {
  usePendingFiles,
  useResolvePendingFiles,
} from '@/state/pendingFiles/pendingFiles.hooks';
import {
  useClearFoundVirtualFolders,
  useVirtualFolders,
} from '@/state/virtualFolders/virtualFolders.hooks';

type ReturnType = {
  files: DappFilesAndVirtualFolders[];
  isLoading: boolean;
  refetch: (
    options?: RefetchOptions,
  ) => Promise<QueryObserverResult<DappFileOrFolder[], Error>>;
  isError: boolean;
  error: Error | null;
};

type UseFilesAndFoldersOptions = {
  enabled?: boolean;
  skipAuth?: boolean;
};

export function useFilesAndFolders(
  bucketId: string,
  path?: string,
  options?: UseFilesAndFoldersOptions,
): ReturnType {
  const virtualFolders = useVirtualFolders(bucketId, path);
  const cleanVirtualFolder = useClearFoundVirtualFolders(bucketId, path ?? '');
  const isEnabled = options?.enabled ?? true;
  const skipAuth = options?.skipAuth ?? false;

  const {
    data: files,
    isLoading,
    refetch,
    isError,
    error,
  } = useFileList(bucketId, path, {
    enabled: isEnabled,
    skipAuth,
    onSuccess: (files) => {
      cleanVirtualFolder(files);
    },
  });
  const { errorNotification } = useMspNotifications();
  const pendingFiles = usePendingFiles();
  const resolvePendingFiles = useResolvePendingFiles();

  const filesAndVirtualFolders = useMemo(() => {
    const mapped = virtualFolders
      .map<DappVirtualFolder>((folder) => ({
        name: folder,
        type: 'virtual-folder' as const,
      }))
      .filter(
        (folder) =>
          !files?.some(
            (file) => file.name === folder.name && file.type === 'folder',
          ),
      );

    return [...mapped, ...(files ?? []), ...(pendingFiles ?? [])];
  }, [files, virtualFolders, pendingFiles]);

  const refetchAfterTimeout = useDebouncedCallback(() => refetch(), 15_000);

  useEffect(() => {
    if (!isEnabled) return;

    if (pendingFiles) {
      refetchAfterTimeout();
    }
  }, [isEnabled, pendingFiles, refetchAfterTimeout]);

  useEffect(() => {
    if (!isEnabled) return;

    if (error && isError) {
      errorNotification({
        action: MSP_ACTIONS.fileList,
        message: error.message,
      });
    }
  }, [isEnabled, isError, error, errorNotification]);

  useEffect(() => {
    if (!isEnabled) return;

    resolvePendingFiles(files ?? []);
  }, [isEnabled, files, resolvePendingFiles]);

  return {
    files: filesAndVirtualFolders,
    isLoading,
    refetch,
    isError,
    error,
  };
}
