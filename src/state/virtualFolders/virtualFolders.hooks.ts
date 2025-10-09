import { useAtomValue, useSetAtom } from 'jotai';

import { useCallback, useMemo } from 'react';
import { getVirtualFoldersToRemove } from '@/utils/virtualFolder/virtualFolder';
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

export function useRemoveVirtualFolder(bucketId: string, fileLocation: string) {
  const setVirtualFolders = useSetAtom(virtualFoldersAtom);
  const current = useVirtualFoldersById(bucketId.replace('0x', '')); // TODO: remove this IF IT GETS FIXED IN THE SDK

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ virtualFolders.hooks.ts:56 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* bucketId = ');
  console.log(bucketId);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ virtualFolders.hooks.ts:56 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* current = ');
  console.log(current);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ virtualFolders.hooks.ts:56 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* fileLocation = ');
  console.log(fileLocation);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  const withoutFile = fileLocation.split('/').slice(0, -1).join('/');
  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ virtualFolders.hooks.ts:66 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* withoutFile = ');
  console.log(withoutFile);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  // without file e.g. folder1/folder2/folder3
  // need to remove folder1/folder2/folder3, folder1/folder2, folder1

  const foldersToRemove = getVirtualFoldersToRemove(fileLocation);

  const cleaned = current.filter((p) => !foldersToRemove.includes(p));

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ virtualFolders.hooks.ts:100 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* cleaned = ');
  console.log(cleaned);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ virtualFolders.hooks.ts:98 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* foldersToRemove = ');
  console.log(foldersToRemove);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  return useCallback(() => {
    const cloned = structuredClone(current);

    // cloned[bucketId] = current.filter((p) => p !== path);
    // setVirtualFolders(cloned);
  }, [current]);
}
