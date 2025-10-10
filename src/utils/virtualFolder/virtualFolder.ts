import { isNotDefined } from '@/utils/common';

// 'first/second/third/this-should-stay'
// => ['first/second/third', 'first/second', 'first', 'first/second/third/this-should-stay']
export function getVirtualFoldersToRemove(path: string) {
  const parts = path.split('/');

  const result = parts
    .map((_, index) => {
      return parts.slice(0, parts.length - index).join('/');
    })
    .filter(Boolean);

  return result;
}

export function getVirtualFolderNames(
  foldersPath: string[],
  currentPath?: string,
) {
  return foldersPath
    .filter((virtualFolderPath) => {
      const cleanedPath = virtualFolderPath.endsWith('/')
        ? virtualFolderPath.slice(0, -1)
        : virtualFolderPath;

      const withoutFolderName = cleanedPath.split('/').slice(0, -1).join('/');
      const isRootFolder = cleanedPath.lastIndexOf('/') === 0;
      const isRootPathAndRootFolder = isNotDefined(currentPath) && isRootFolder;

      return withoutFolderName === currentPath || isRootPathAndRootFolder;
    })
    .map((p) => p.split('/').pop() ?? p);
}
