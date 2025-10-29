import { atomWithStorage } from 'jotai/utils';

export type PendingFile = {
  name: string;
  type: 'pending-file';
  expiresAt: number;
};
type Path = string;

type PendingFileMap = Record<Path, PendingFile[]>;

const key = '@wayne/pending_files';

export const pendingFilesAtom = atomWithStorage<PendingFileMap>(key, {});
