import { atom } from 'jotai';

export enum UploadStatus {
  Uploading = 'uploading',
  Success = 'success',
  Error = 'error',
}

export interface FileUploadEntry {
  id: string;
  fileName: string;
  fileSize: number;
  status: UploadStatus;
  error?: string;
}

export const activeUploadsAtom = atom<FileUploadEntry[]>([]);
