import { useAtomValue, useSetAtom } from 'jotai';

import { useCallback, useMemo } from 'react';
import {
  createVirtualFoldersToSave,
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
      const byBucket = cloned[bucketId] ?? [];

      const toSave = createVirtualFoldersToSave(byBucket, path, folderName);

      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ virtualFolders.hooks.ts:44 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* toSave = ');
      console.log(toSave);
      console.log(
        '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
      );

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
  const bucketIdWithout0x = bucketId.replace('0x', '');
  const current = useVirtualFoldersById(bucketIdWithout0x);
  const setVirtualFolders = useSetVirtualFolderForBucket(bucketIdWithout0x);

  return useCallback(() => {
    const cleaned = getVirtualFoldersToRemove(current, fileLocation);

    setVirtualFolders(cleaned);
  }, [current, fileLocation, setVirtualFolders]);
}
