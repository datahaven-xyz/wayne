import { useAtomValue, useSetAtom } from 'jotai';

import { useCallback, useMemo } from 'react';
import type { DappFileOrFolder } from '@/services/mspService/types';
import {
  createVirtualFoldersToSave,
  getVirtualFolderNames,
  getVirtualFoldersFoundPaths,
  getVirtualFoldersToRemove,
} from '@/utils/virtualFolder/virtualFolder';
import { virtualFoldersAtom } from './virtualFolders.atoms';

export type VirtualFolders = string[];

function useVirtualFoldersById(bucketId: string): VirtualFolders {
  const virtualFolders = useAtomValue(virtualFoldersAtom);

  return virtualFolders[bucketId] || [];
}

function useSetVirtualFolderForBucket(bucketId: string) {
  const setVirtualFolders = useSetAtom(virtualFoldersAtom);
  const current = useAtomValue(virtualFoldersAtom);

  return useCallback(
    (newFolders: string[]) => {
      const cloned = structuredClone(current);
      cloned[bucketId] = newFolders;
      setVirtualFolders(cloned);
    },
    [setVirtualFolders, bucketId, current],
  );
}

export function useAddVirtualFolderForBucket(bucketId: string) {
  const setVirtualFolders = useSetAtom(virtualFoldersAtom);
  const current = useAtomValue(virtualFoldersAtom);

  return useCallback(
    (path: string, folderName: string) => {
      const cloned = structuredClone(current);
      const byBucket = cloned[bucketId] ?? [];

      const toSave = createVirtualFoldersToSave(byBucket, path, folderName);

      cloned[bucketId] = toSave;
      setVirtualFolders(cloned);
    },
    [setVirtualFolders, bucketId, current],
  );
}

export function useVirtualFolders(
  bucketId: string,
  path?: string,
): VirtualFolders {
  const current = useVirtualFoldersById(bucketId);

  const virtualFolders = useMemo(() => {
    return getVirtualFolderNames(current, path);
  }, [path, current]);

  return virtualFolders;
}

export function useRemoveVirtualFolder(bucketId: string, fileLocation: string) {
  const current = useVirtualFoldersById(bucketId);
  const setVirtualFolders = useSetVirtualFolderForBucket(bucketId);

  return useCallback(() => {
    const cleaned = getVirtualFoldersToRemove(current, fileLocation);

    setVirtualFolders(cleaned);
  }, [current, fileLocation, setVirtualFolders]);
}

export function useClearFoundVirtualFolders(bucketId: string, path: string) {
  const current = useVirtualFoldersById(bucketId);

  const setVirtualFolders = useSetVirtualFolderForBucket(bucketId);

  return useCallback(
    (files: DappFileOrFolder[] | undefined) => {
      const virtualFoldersFoundPath = getVirtualFoldersFoundPaths(
        current,
        files,
        path,
      );

      if (!virtualFoldersFoundPath.length) {
        return;
      }

      const cleaned = getVirtualFoldersToRemove(
        current,
        virtualFoldersFoundPath,
      );
      setVirtualFolders(cleaned);
    },
    [current, setVirtualFolders, path],
  );
}
