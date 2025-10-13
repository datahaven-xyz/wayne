export type DappVirtualFolder = {
  name: string;
  type: 'virtual-folder';
};

export type DappFile = {
  name: string;
  type: 'file';
  sizeBytes: number;
  fileKey: string;
};
export type DappFolder = {
  name: string;
  type: 'folder';
};
export type DappFileOrFolder = DappFile | DappFolder;

export type FilesAndVirtualFolders = DappFileOrFolder | DappVirtualFolder;

// ts-unused-exports:disable-next-line
export function isFile(params: FilesAndVirtualFolders): params is DappFile {
  return params.type === 'file';
}

export function isFolder(params: FilesAndVirtualFolders): params is DappFolder {
  return params.type === 'folder';
}

export const isVirtualFolder = (
  file: FilesAndVirtualFolders,
): file is DappVirtualFolder => {
  return file.type === 'virtual-folder';
};
