import { describe, expect, it } from 'vitest';
import type {
  DappFile,
  DappFolder,
  DappVirtualFolder,
} from '@/services/mspService/types';
import type { PendingFile } from '@/state/pendingFiles/pendingFiles.atoms';
import { sortFiles } from './sorting.utils';

const createFile = (
  name: string,
  sizeBytes: number,
  status: DappFile['status'] = 'ready',
  uploadedAt: Date = new Date('2024-01-01T00:00:00.000Z'),
): DappFile => ({
  name,
  type: 'file',
  sizeBytes,
  fileKey: `key-${name}`,
  status,
  uploadedAt,
});

const createFolder = (name: string): DappFolder => ({
  name,
  type: 'folder',
});

const createVirtualFolder = (name: string): DappVirtualFolder => ({
  name,
  type: 'virtual-folder',
});

const createPendingFile = (name: string): PendingFile => ({
  name,
  type: 'pending-file',
  expiresAt: Date.now() + 1000,
});

describe('sortFiles', () => {
  describe('when sortField is null', () => {
    it('returns files in original order', () => {
      const files = [
        createFile('zebra.txt', 100),
        createFile('apple.txt', 50),
        createFile('banana.txt', 200),
      ];

      const result = sortFiles(files, null, 'asc');

      expect(result).toEqual(files);
      expect(result[0].name).toBe('zebra.txt');
      expect(result[1].name).toBe('apple.txt');
      expect(result[2].name).toBe('banana.txt');
    });
  });

  describe('when sorting by name', () => {
    it('sorts ascending correctly', () => {
      const files = [
        createFile('zebra.txt', 100),
        createFile('apple.txt', 50),
        createFile('banana.txt', 200),
      ];

      const result = sortFiles(files, 'name', 'asc');

      expect(result[0].name).toBe('apple.txt');
      expect(result[1].name).toBe('banana.txt');
      expect(result[2].name).toBe('zebra.txt');
    });

    it('sorts descending correctly', () => {
      const files = [
        createFile('apple.txt', 50),
        createFile('zebra.txt', 100),
        createFile('banana.txt', 200),
      ];

      const result = sortFiles(files, 'name', 'desc');

      expect(result[0].name).toBe('zebra.txt');
      expect(result[1].name).toBe('banana.txt');
      expect(result[2].name).toBe('apple.txt');
    });

    it('handles case-insensitive sorting', () => {
      const files = [
        createFile('Zebra.txt', 100),
        createFile('apple.txt', 50),
        createFile('Banana.txt', 200),
      ];

      const result = sortFiles(files, 'name', 'asc');

      expect(result[0].name).toBe('apple.txt');
      expect(result[1].name).toBe('Banana.txt');
      expect(result[2].name).toBe('Zebra.txt');
    });

    it('sorts mixed file types by name', () => {
      const files = [
        createFile('zebra.txt', 100),
        createFolder('apple'),
        createVirtualFolder('banana'),
        createPendingFile('cherry'),
      ];

      const result = sortFiles(files, 'name', 'asc');

      expect(result[0].name).toBe('apple');
      expect(result[1].name).toBe('banana');
      expect(result[2].name).toBe('cherry');
      expect(result[3].name).toBe('zebra.txt');
    });
  });

  describe('when sorting by size', () => {
    it('sorts ascending correctly', () => {
      const files = [
        createFile('large.txt', 1000),
        createFile('small.txt', 100),
        createFile('medium.txt', 500),
      ];

      const result = sortFiles(files, 'size', 'asc');

      expect(result[0].name).toBe('small.txt');
      expect(result[0].type === 'file' && result[0].sizeBytes).toBe(100);
      expect(result[1].name).toBe('medium.txt');
      expect(result[1].type === 'file' && result[1].sizeBytes).toBe(500);
      expect(result[2].name).toBe('large.txt');
      expect(result[2].type === 'file' && result[2].sizeBytes).toBe(1000);
    });

    it('sorts descending correctly', () => {
      const files = [
        createFile('small.txt', 100),
        createFile('large.txt', 1000),
        createFile('medium.txt', 500),
      ];

      const result = sortFiles(files, 'size', 'desc');

      expect(result[0].name).toBe('large.txt');
      expect(result[0].type === 'file' && result[0].sizeBytes).toBe(1000);
      expect(result[1].name).toBe('medium.txt');
      expect(result[1].type === 'file' && result[1].sizeBytes).toBe(500);
      expect(result[2].name).toBe('small.txt');
      expect(result[2].type === 'file' && result[2].sizeBytes).toBe(100);
    });

    it('treats non-file items as size 0', () => {
      const files = [
        createFile('large.txt', 1000),
        createFolder('folder1'),
        createVirtualFolder('vfolder1'),
        createPendingFile('pending1'),
        createFile('small.txt', 100),
      ];

      const result = sortFiles(files, 'size', 'asc');

      // Non-file items should come first (size 0)
      const nonFileIndices = [0, 1, 2];
      nonFileIndices.forEach((index) => {
        expect(result[index].type).not.toBe('file');
      });

      // Files should come after, sorted by size
      expect(result[3].name).toBe('small.txt');
      expect(result[4].name).toBe('large.txt');
    });

    it('handles files with same size', () => {
      const files = [
        createFile('file1.txt', 100),
        createFile('file2.txt', 100),
        createFile('file3.txt', 100),
      ];

      const result = sortFiles(files, 'size', 'asc');

      // Should maintain relative order for equal sizes
      expect(result).toHaveLength(3);
      expect(
        result.every((f) => f.type === 'file' && f.sizeBytes === 100),
      ).toBe(true);
    });
  });

  describe('edge cases', () => {
    it('handles empty array', () => {
      const result = sortFiles([], 'name', 'asc');
      expect(result).toEqual([]);
    });

    it('handles single item', () => {
      const files = [createFile('single.txt', 100)];
      const result = sortFiles(files, 'name', 'asc');
      expect(result).toEqual(files);
      expect(result[0].name).toBe('single.txt');
    });

    it('does not mutate original array', () => {
      const files = [createFile('zebra.txt', 100), createFile('apple.txt', 50)];
      const original = [...files];

      sortFiles(files, 'name', 'asc');

      expect(files).toEqual(original);
    });
  });
});
