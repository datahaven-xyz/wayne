import { useAtomValue, useSetAtom } from 'jotai';
import { usePathname } from 'next/navigation';
import { useCallback } from 'react';
import {
  type DappFilesAndVirtualFolders,
  isFile,
} from '@/services/mspService/types';
import { isExpired } from '@/utils/date/date';
import { type PendingFile, pendingFilesAtom } from './pendingFiles.atoms';

const PENDING_FILE_TTL = 5 * 60 * 1000;

function cleanupExpiredFiles(files: PendingFile[]): PendingFile[] {
  return files.filter((file) => !isExpired(file.expiresAt));
}

export function usePendingFiles() {
  const pathname = usePathname();
  return useAtomValue(pendingFilesAtom)[pathname];
}

export function useAddPendingFile() {
  const pathname = usePathname();

  const set = useSetAtom(pendingFilesAtom);

  return useCallback(
    (name: string) => {
      const nextItem: PendingFile = {
        type: 'pending-file',
        name,
        expiresAt: Date.now() + PENDING_FILE_TTL,
      };

      set((prev) => {
        const base = prev ?? {};
        const list = base[pathname] ?? [];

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

        if (!current.length) {
          return prev;
        }

        const cleanCurrent = cleanupExpiredFiles(current);
        const names = new Set(
          files.filter((file) => isFile(file)).map((b) => b.name),
        );
        const stillPending = cleanCurrent.filter((b) => !names.has(b.name));

        if (stillPending.length !== current.length) {
          return { ...base, [pathname]: stillPending };
        }

        return prev;
      });
    },
    [pathname, set],
  );
}
