import { useAtomValue, useSetAtom } from 'jotai';

import { useCallback, useMemo } from 'react';
import { getVirtualFoldersToRemove } from '@/utils/virtualFolder/virtualFolder';
import { virtualFoldersAtom } from './virtualFolders.atoms';

export type VirtualFolders = string[];

export function useVirtualFoldersById(bucketId: string): VirtualFolders {
  const virtualFolders = useAtomValue(virtualFoldersAtom);

  return virtualFolders[bucketId] || [];
}

export function useSetVirtualFolderForBucket(bucketId: string) {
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
      const fullPath = `${path}/${folderName}`;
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
    return current
      .filter((p) => {
        const withoutFolderName = p.split('/').slice(0, -1).join('/');
        return withoutFolderName === path;
      })
      .map((p) => p.split('/').pop() ?? p);
  }, [path, current]);

  return virtualFolders;
}

export function useRemoveVirtualFolder(bucketId: string, fileLocation: string) {
  const current = useVirtualFoldersById(bucketId.replace('0x', '')); // TODO: remove this IF IT GETS FIXED IN THE SDK
  const setVirtualFolders = useSetVirtualFolderForBucket(bucketId);

  return useCallback(() => {
    const cloned = structuredClone(current);
    const foldersToRemove = getVirtualFoldersToRemove(fileLocation);
    const cleaned = cloned.filter((p) => !foldersToRemove.includes(p));

    setVirtualFolders(cleaned);
  }, [current, fileLocation, setVirtualFolders]);
}
