import { atomWithStorage } from 'jotai/utils';

type VirtualFoldersAtomType = {
  [key: string]: string[];
};

const key = '@wayne/virtual_folders';

export const virtualFoldersAtom = atomWithStorage<VirtualFoldersAtomType>(
  key,
  {},
);
