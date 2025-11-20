import {
  type DappFilesAndVirtualFolders,
  isFile,
} from '@/services/mspService/types';

export type SortField = 'name' | 'size' | null;
export type SortDirection = 'asc' | 'desc';

export function sortFiles(
  files: DappFilesAndVirtualFolders[],
  sortField: SortField,
  sortDirection: SortDirection,
): DappFilesAndVirtualFolders[] {
  // Always return an array, even if input is undefined/null
  if (!files || files.length === 0) {
    return [];
  }

  if (!sortField) {
    return [...files];
  }

  const sorted = [...files].sort((a, b) => {
    if (sortField === 'name') {
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();
      const comparison = nameA.localeCompare(nameB);
      return sortDirection === 'asc' ? comparison : -comparison;
    }

    if (sortField === 'size') {
      const sizeA = isFile(a) ? a.sizeBytes : 0;
      const sizeB = isFile(b) ? b.sizeBytes : 0;
      const comparison = sizeA - sizeB;
      return sortDirection === 'asc' ? comparison : -comparison;
    }

    return 0;
  });

  return sorted;
}
