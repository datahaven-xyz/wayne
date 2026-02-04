import { describe, expect, it } from 'vitest';
import type { DappFileOrFolder } from '@/services/mspService/types';
import {
  createVirtualFoldersToSave,
  getNestedFoldersFromPath,
  getVirtualFolderNames,
  getVirtualFoldersFoundPaths,
  getVirtualFoldersToRemove,
} from './virtualFolder';

describe(`${getNestedFoldersFromPath.name}`, () => {
  it('should return all parent paths for a nested path', () => {
    const path = 'first/second/third/this-should-stay';
    const result = getNestedFoldersFromPath(path);

    expect(result).toEqual([
      'first/second/third/this-should-stay',
      'first/second/third',
      'first/second',
      'first',
    ]);
  });

  it('should handle a single segment path', () => {
    const path = 'single';
    const result = getNestedFoldersFromPath(path);

    expect(result).toEqual(['single']);
  });

  it('should handle a two-segment path', () => {
    const path = 'parent/child';
    const result = getNestedFoldersFromPath(path);

    expect(result).toEqual(['parent/child', 'parent']);
  });

  it('should handle empty string', () => {
    const path = '';
    const result = getNestedFoldersFromPath(path);

    expect(result).toEqual([]);
  });

  it('should handle path with only slashes', () => {
    const path = '///';
    const result = getNestedFoldersFromPath(path);

    expect(result).toEqual(['///', '//', '/']);
  });

  it('should handle path with empty segments', () => {
    const path = 'first//second/third';
    const result = getNestedFoldersFromPath(path);

    expect(result).toEqual([
      'first//second/third',
      'first//second',
      'first/',
      'first',
    ]);
  });

  it('should handle path starting with slash', () => {
    const path = '/root/folder/file';
    const result = getNestedFoldersFromPath(path);

    expect(result).toEqual(['/root/folder/file', '/root/folder', '/root']);
  });

  it('should handle path ending with slash', () => {
    const path = 'folder/subfolder/';
    const result = getNestedFoldersFromPath(path);

    expect(result).toEqual(['folder/subfolder/', 'folder/subfolder', 'folder']);
  });

  it('should handle deeply nested paths', () => {
    const path = 'a/b/c/d/e/f/g/h';
    const result = getNestedFoldersFromPath(path);

    expect(result).toEqual([
      'a/b/c/d/e/f/g/h',
      'a/b/c/d/e/f/g',
      'a/b/c/d/e/f',
      'a/b/c/d/e',
      'a/b/c/d',
      'a/b/c',
      'a/b',
      'a',
    ]);
  });

  it('should handle paths with special characters', () => {
    const path = 'folder-name/sub_folder/file.name';
    const result = getNestedFoldersFromPath(path);

    expect(result).toEqual([
      'folder-name/sub_folder/file.name',
      'folder-name/sub_folder',
      'folder-name',
    ]);
  });

  it('should handle paths with numbers', () => {
    const path = 'folder1/subfolder2/file3';
    const result = getNestedFoldersFromPath(path);

    expect(result).toEqual([
      'folder1/subfolder2/file3',
      'folder1/subfolder2',
      'folder1',
    ]);
  });
});

describe(`${getVirtualFolderNames.name}`, () => {
  it('should return child folder names for a given path', () => {
    const folders = [
      'first/second/third',
      'first/second/fourth',
      'first/another',
      'first/second',
      'root',
    ];

    const result = getVirtualFolderNames(folders, 'first/second');

    expect(result).toEqual(['third', 'fourth']);
  });

  it('should return root folder names when path is "undefined"', () => {
    const folders = [
      '/alpha',
      '/beta',
      'gamma',
      'delta/child',
      '/epsilon/zeta',
    ];

    const result = getVirtualFolderNames(folders);

    expect(result).toEqual(['alpha', 'beta', 'gamma']);
  });

  it('should return empty array when no folders match the given path', () => {
    const folders = ['a/b', 'a/b/c', 'x/y/z'];
    const result = getVirtualFolderNames(folders, 'not/matching');
    expect(result).toEqual([]);
  });

  it('should handle empty string path by returning names whose parent is empty', () => {
    const folders = ['one', 'two', 'a/b', '/root'];
    const result = getVirtualFolderNames(folders, '');
    expect(result).toEqual(['one', 'two', 'root']);
  });

  it('should handle folders with trailing slash when parent matches', () => {
    const folders = ['a/b/c/', 'a/b/d'];
    const result = getVirtualFolderNames(folders, 'a/b');
    // Note: trailing slash yields an empty last segment for the name
    // Maybe need to handle
    expect(result).toEqual(['c', 'd']);
  });

  it('should return child folder names for a given path with trailing slash', () => {
    const folders = [
      'first/second/third/',
      'first/second/fourth',
      'first/another',
      'first/second',
      'root',
    ];

    const result = getVirtualFolderNames(folders, 'first/second');

    expect(result).toEqual(['third', 'fourth']);
  });
});

describe(`${createVirtualFoldersToSave.name}`, () => {
  it('keeps uniqueness when adding same path twice', () => {
    const existing = ['a/b'];
    const once = createVirtualFoldersToSave(existing, 'a', 'b');
    const twice = createVirtualFoldersToSave(once, 'a', 'b');
    expect(twice).toEqual(['a/b']);
  });

  it('creates non-root path when path is undefined', () => {
    const result = createVirtualFoldersToSave([], undefined, 'docs');
    expect(result).toEqual(['docs']);
  });

  it('concats path and folderName verbatim when provided', () => {
    const result = createVirtualFoldersToSave([], 'x/y', 'z');
    expect(result).toEqual(['x/y/z']);
  });
});

describe(`${getVirtualFoldersFoundPaths.name}`, () => {
  it('uses the provided path when empty string is supplied', () => {
    const saved = ['docs', 'drafts'];
    const files: DappFileOrFolder[] = [
      { name: 'docs', type: 'folder' },
      { name: 'notes', type: 'folder' },
    ];

    const result = getVirtualFoldersFoundPaths(saved, files, '');

    expect(result).toEqual(['docs']);
  });

  it('prefixes the returned folders with the provided path', () => {
    const saved = ['parent/child', 'parent/other'];
    const files: DappFileOrFolder[] = [{ name: 'child', type: 'folder' }];

    const result = getVirtualFoldersFoundPaths(saved, files, 'parent');

    expect(result).toEqual(['parent/child']);
  });

  it('returns empty array when no folders match the provided path', () => {
    const saved = ['parent/child'];
    const files: DappFileOrFolder[] = [{ name: 'documents', type: 'folder' }];

    const result = getVirtualFoldersFoundPaths(saved, files, 'parent');

    expect(result).toEqual([]);
  });

  it('returns empty array when files list is undefined', () => {
    const saved = ['docs'];

    const result = getVirtualFoldersFoundPaths(saved, undefined, '');

    expect(result).toEqual([]);
  });
});

describe(`${getVirtualFoldersToRemove.name}`, () => {
  it('removes nested folders when provided an array of paths', () => {
    const saved = ['docs', 'docs/guides', 'docs/guides/v1', 'archive'];

    const result = getVirtualFoldersToRemove(saved, ['docs/guides/v1']);

    expect(result).toEqual(['archive']);
  });

  it('handles multiple array entries and preserves unrelated folders', () => {
    const saved = [
      'alpha',
      'alpha/beta',
      'alpha/beta/gamma',
      'reports',
      'reports/2024',
      'misc',
    ];

    const result = getVirtualFoldersToRemove(saved, [
      'alpha/beta/gamma',
      'reports/2024',
    ]);

    expect(result).toEqual(['misc']);
  });
});
