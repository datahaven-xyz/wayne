import { atom } from 'jotai';

export const UploadStatus = {
  Uploading: 'uploading',
  Success: 'success',
  Error: 'error',
} as const;

type UploadStatus = (typeof UploadStatus)[keyof typeof UploadStatus];

export interface FileUploadEntry {
  id: string;
  fileName: string;
  fileSize: number;
  status: UploadStatus;
  error?: string;
}

export const activeUploadsAtom = atom<FileUploadEntry[]>([]);
