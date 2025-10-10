import { useAtomValue, useSetAtom } from 'jotai';

import { useCallback, useMemo } from 'react';
import { isDefined } from '@/utils/common';
import {
  getVirtualFolderNames,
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
      const fullPath = isDefined(path)
        ? `${path}/${folderName}`
        : `${folderName}`;
      const forBucket = current[bucketId] ?? [];
      const currentSet = new Set(forBucket);
      currentSet.add(fullPath);

      cloned[bucketId] = Array.from(currentSet);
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
  const bucketIdWithout0x = bucketId.replace('0x', '');
  const current = useVirtualFoldersById(bucketIdWithout0x);
  const setVirtualFolders = useSetVirtualFolderForBucket(bucketIdWithout0x);

  return useCallback(() => {
    const cloned = structuredClone(current);
    const foldersToRemove = getVirtualFoldersToRemove(fileLocation);
    const cleaned = cloned.filter((p) => !foldersToRemove.includes(p));

    setVirtualFolders(cleaned);
  }, [current, fileLocation, setVirtualFolders]);
}
