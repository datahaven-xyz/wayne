import { atomWithStorage } from 'jotai/utils';

type VirtualFoldersAtomType = {
  [key: string]: string[];
};

const key = '@wayne/virtual-folders';

export const virtualFoldersAtom = atomWithStorage<VirtualFoldersAtomType>(
  key,
  {},
);
