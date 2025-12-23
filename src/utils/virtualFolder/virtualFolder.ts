import type { DappFileOrFolder } from '@/services/mspService/types';
import type { VirtualFolders } from '@/state/virtualFolders/virtualFolders.hooks';
import { isNotDefined } from '@/utils/common';

// 'first/second/third/this-should-stay'
// => ['first/second/third', 'first/second', 'first', 'first/second/third/this-should-stay']
export function getNestedFoldersFromPath(path: string) {
  const parts = path.split('/');

  const result = parts
    .map((_, index) => {
      return parts.slice(0, parts.length - index).join('/');
    })
    .filter(Boolean);

  return result;
}

export function getVirtualFoldersToRemove(
  saved: VirtualFolders,
  path: string[] | string,
) {
  const cloned = structuredClone(saved);

  const foldersToRemove =
    typeof path === 'string'
      ? getNestedFoldersFromPath(path)
      : path.flatMap((p) => getNestedFoldersFromPath(p));
  const cleaned = cloned.filter((p) => !foldersToRemove.includes(p));

  return cleaned;
}

export function getVirtualFolderNames(
  foldersPath: VirtualFolders,
  currentPath?: string,
) {
  return foldersPath
    .map((virtualFolderPath) => {
      const cleanedPath = virtualFolderPath.endsWith('/')
        ? virtualFolderPath.slice(0, -1)
        : virtualFolderPath;

      const parentPath = cleanedPath.split('/').slice(0, -1).join('/');
      const folderName = cleanedPath.split('/').pop() ?? cleanedPath;

      const isRootFolder =
        cleanedPath.lastIndexOf('/') === -1 ||
        cleanedPath.lastIndexOf('/') === 0; // e.g. '/alpha'
      const isRootPathAndRootFolder = isNotDefined(currentPath) && isRootFolder;
      const matchesParent = isNotDefined(currentPath)
        ? false
        : parentPath === currentPath;

      return {
        matches: matchesParent || isRootPathAndRootFolder,
        folderName,
      };
    })
    .filter((x) => x.matches)
    .map((x) => x.folderName);
}

export function createVirtualFoldersToSave(
  existing: VirtualFolders,
  path: string | undefined,
  folderName: string,
): VirtualFolders {
  const fullPath = path ? `${path}/${folderName}` : `${folderName}`;
  const currentSet = new Set(existing);
  currentSet.add(fullPath);
  return Array.from(currentSet);
}

export function getVirtualFoldersFoundPaths(
  savedFolders: VirtualFolders,
  files: DappFileOrFolder[] | undefined,
  currentPath?: string,
): VirtualFolders {
  if (!files?.length) {
    return [];
  }

  const normalizedPath =
    currentPath && currentPath.length > 0 ? currentPath : undefined;
  const folderNames = getVirtualFolderNames(savedFolders, normalizedPath);

  if (!folderNames.length) {
    return [];
  }

  const existingFolderNames = files.reduce<string[]>((acc, file) => {
    if (file.type === 'folder') {
      acc.push(file.name);
    }

    return acc;
  }, []);
  const existingFolderNamesSet = new Set(existingFolderNames);

  return folderNames
    .filter((name) => existingFolderNamesSet.has(name))
    .map((name) => (normalizedPath ? `${normalizedPath}/${name}` : name));
}
