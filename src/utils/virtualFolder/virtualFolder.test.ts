import { describe, expect, it } from 'vitest';
import { getVirtualFoldersToRemove } from './virtualFolder';

describe('getVirtualFoldersToRemove', () => {
  it('should return all parent paths for a nested path', () => {
    const path = 'first/second/third/this-should-stay';
    const result = getVirtualFoldersToRemove(path);

    expect(result).toEqual([
      'first/second/third/this-should-stay',
      'first/second/third',
      'first/second',
      'first',
    ]);
  });

  it('should handle a single segment path', () => {
    const path = 'single';
    const result = getVirtualFoldersToRemove(path);

    expect(result).toEqual(['single']);
  });

  it('should handle a two-segment path', () => {
    const path = 'parent/child';
    const result = getVirtualFoldersToRemove(path);

    expect(result).toEqual(['parent/child', 'parent']);
  });

  it('should handle empty string', () => {
    const path = '';
    const result = getVirtualFoldersToRemove(path);

    expect(result).toEqual([]);
  });

  it('should handle path with only slashes', () => {
    const path = '///';
    const result = getVirtualFoldersToRemove(path);

    expect(result).toEqual(['///', '//', '/']);
  });

  it('should handle path with empty segments', () => {
    const path = 'first//second/third';
    const result = getVirtualFoldersToRemove(path);

    expect(result).toEqual([
      'first//second/third',
      'first//second',
      'first/',
      'first',
    ]);
  });

  it('should handle path starting with slash', () => {
    const path = '/root/folder/file';
    const result = getVirtualFoldersToRemove(path);

    expect(result).toEqual(['/root/folder/file', '/root/folder', '/root']);
  });

  it('should handle path ending with slash', () => {
    const path = 'folder/subfolder/';
    const result = getVirtualFoldersToRemove(path);

    expect(result).toEqual(['folder/subfolder/', 'folder/subfolder', 'folder']);
  });

  it('should handle deeply nested paths', () => {
    const path = 'a/b/c/d/e/f/g/h';
    const result = getVirtualFoldersToRemove(path);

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
    const result = getVirtualFoldersToRemove(path);

    expect(result).toEqual([
      'folder-name/sub_folder/file.name',
      'folder-name/sub_folder',
      'folder-name',
    ]);
  });

  it('should handle paths with numbers', () => {
    const path = 'folder1/subfolder2/file3';
    const result = getVirtualFoldersToRemove(path);

    expect(result).toEqual([
      'folder1/subfolder2/file3',
      'folder1/subfolder2',
      'folder1',
    ]);
  });
});
