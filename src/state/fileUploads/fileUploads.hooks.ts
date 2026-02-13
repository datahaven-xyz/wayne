import { useAtomValue, useSetAtom } from 'jotai';
import { useCallback } from 'react';
import {
  activeUploadsAtom,
  type FileUploadEntry,
  UploadStatus,
} from './fileUploads.atoms';

export function useActiveUploads(): FileUploadEntry[] {
  return useAtomValue(activeUploadsAtom);
}

export function useAddUpload() {
  const set = useSetAtom(activeUploadsAtom);

  return useCallback(
    (entry: Pick<FileUploadEntry, 'id' | 'fileName' | 'fileSize'>) => {
      const upload: FileUploadEntry = {
        ...entry,
        status: UploadStatus.Uploading,
      };

      set((prev) => [...prev, upload]);
    },
    [set],
  );
}

export function useSetUploadComplete() {
  const set = useSetAtom(activeUploadsAtom);

  return useCallback(
    (id: string) => {
      set((prev) =>
        prev.map((entry) =>
          entry.id === id ? { ...entry, status: UploadStatus.Success } : entry,
        ),
      );
    },
    [set],
  );
}

export function useSetUploadError() {
  const set = useSetAtom(activeUploadsAtom);

  return useCallback(
    (id: string, error: string) => {
      set((prev) =>
        prev.map((entry) =>
          entry.id === id
            ? { ...entry, status: UploadStatus.Error, error }
            : entry,
        ),
      );
    },
    [set],
  );
}

export function useDismissUpload() {
  const set = useSetAtom(activeUploadsAtom);

  return useCallback(
    (id: string) => {
      set((prev) => prev.filter((entry) => entry.id !== id));
    },
    [set],
  );
}
