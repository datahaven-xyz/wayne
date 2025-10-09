import { useAtomValue, useSetAtom } from 'jotai';

import { useCallback, useMemo } from 'react';

import { virtualFoldersAtom } from './virtualFolders.atoms';

export type VirtualFolders = string[];

export function useVirtualFoldersById(bucketId: string): VirtualFolders {
  const virtualFolders = useAtomValue(virtualFoldersAtom);

  return virtualFolders[bucketId] || [];
}

export function useSetVirtualFolder(bucketId: string) {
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
