import {
  type DappFile,
  type DappFilesAndVirtualFolders,
  isFile,
} from '@/services/mspService/types';

export type SortField = 'name' | 'size' | null;
export type SortDirection = 'asc' | 'desc';

export function filterFilesBySearch(
  files: DappFilesAndVirtualFolders[],
  query: string,
): DappFilesAndVirtualFolders[] {
  const trimmed = query.trim();

  if (!trimmed) {
    return files;
  }

  return files.filter((file) => fuzzyMatch(file.name, trimmed));
}

function fuzzyMatch(text: string, query: string): boolean {
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();

  return lowerText.includes(lowerQuery);
}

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

export function dedupeFilesByStatus(
  files: DappFilesAndVirtualFolders[],
): DappFilesAndVirtualFolders[] {
  return files.filter((file, index) => {
    if (isFile(file)) {
      const foundDuplicate = files.find(
        (candidate, candidateIndex): candidate is DappFile =>
          candidateIndex !== index &&
          isFile(candidate) &&
          candidate.fileKey === file.fileKey,
      );

      if (!foundDuplicate) {
        return true;
      }

      return file.uploadedAt < foundDuplicate.uploadedAt;
    }
    return true;
  });
}
