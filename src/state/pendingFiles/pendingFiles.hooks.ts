import { useAtomValue, useSetAtom } from 'jotai';
import { usePathname } from 'next/navigation';
import { useCallback } from 'react';
import {
  type DappFilesAndVirtualFolders,
  isFile,
} from '@/services/mspService/types';
import { type PendingFile, pendingFilesAtom } from './pendingFiles.atoms';

export function usePendingFiles() {
  const pathname = usePathname();
  return useAtomValue(pendingFilesAtom)[pathname];
}

export function useAddPendingFile() {
  const pathname = usePathname();

  const set = useSetAtom(pendingFilesAtom);

  return useCallback(
    (name: string) => {
      const nextItem: PendingFile = { name, createdAt: Date.now() };

      set((prev) => {
        const base = prev ?? {};
        const list = base[pathname] ?? [];
        if (list.some((b) => b.name === name)) return prev;
        const nextList = [...list, nextItem];
        return { ...base, [pathname]: nextList };
      });
    },
    [pathname, set],
  );
}

export function useResolvePendingFiles() {
  const pathname = usePathname();

  const set = useSetAtom(pendingFilesAtom);

  return useCallback(
    (files?: DappFilesAndVirtualFolders[]) => {
      if (!files?.length) return;

      set((prev) => {
        const base = prev ?? {};
        const current = base[pathname] ?? [];
        if (!current.length) return prev;

        const names = new Set(
          files.filter((file) => isFile(file)).map((b) => b.name),
        );
        const stillPending = current.filter((b) => !names.has(b.name));
        if (stillPending.length === current.length) return prev;

        return { ...base, [pathname]: stillPending };
      });
    },
    [pathname, set],
  );
}
