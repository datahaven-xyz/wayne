import { describe, expect, it } from 'vitest';
import type {
  DappFile,
  DappFolder,
  DappVirtualFolder,
} from '@/services/mspService/types';
import type { PendingFile } from '@/state/pendingFiles/pendingFiles.atoms';
import { createTableRows } from './tableRows.utils';

const createFile = (
  name: string,
  sizeBytes: number,
  status: DappFile['status'] = 'ready',
): DappFile => ({
  name,
  type: 'file',
  sizeBytes,
  fileKey: `key-${name}`,
  status,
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

describe('createTableRows', () => {
  const bucketId = 'test-bucket-id';
  const page = 1;
  const pageSize = 10;

  it('creates rows for all file types', () => {
    const items = [
      createFile('file1.txt', 100),
      createFolder('folder1'),
      createVirtualFolder('vfolder1'),
      createPendingFile('pending1'),
    ];

    const rows = createTableRows(items, bucketId, page, pageSize);

    expect(rows).toHaveLength(4);
    expect(rows[0].key).toBe('file-file1.txt');
    expect(rows[1].key).toBe('f-folder1');
    expect(rows[2].key).toBe('vf-vfolder1');
    expect(rows[3].key).toBe('p-pending1');
  });

  it('calculates global index correctly for first page', () => {
    const items = [createFile('file1.txt', 100), createFile('file2.txt', 200)];

    const rows = createTableRows(items, bucketId, 1, 10);

    expect(rows).toHaveLength(2);
    // Global index should be 0 and 1 for first page
    expect(rows[0].props.index).toBe(0);
    expect(rows[1].props.index).toBe(1);
  });

  it('calculates global index correctly for second page', () => {
    const items = [createFile('file1.txt', 100), createFile('file2.txt', 200)];

    const rows = createTableRows(items, bucketId, 2, 10);

    expect(rows).toHaveLength(2);
    // Global index should be 10 and 11 for second page (pageSize = 10)
    expect(rows[0].props.index).toBe(10);
    expect(rows[1].props.index).toBe(11);
  });

  it('handles empty array', () => {
    const rows = createTableRows([], bucketId, page, pageSize);
    expect(rows).toHaveLength(0);
  });

  it('passes bucketId to FileRow components', () => {
    const items = [createFile('file1.txt', 100)];

    const rows = createTableRows(items, bucketId, page, pageSize);

    expect(rows).toHaveLength(1);
    expect(rows[0].props.bucketId).toBe(bucketId);
  });

  it('creates correct row types for each item type', () => {
    const items = [
      createPendingFile('pending1'),
      createFolder('folder1'),
      createVirtualFolder('vfolder1'),
      createFile('file1.txt', 100),
    ];

    const rows = createTableRows(items, bucketId, page, pageSize);

    expect(rows).toHaveLength(4);
    // Check that each row has the correct component type by checking key prefixes
    expect(rows[0].key).toContain('p-');
    expect(rows[1].key).toContain('f-');
    expect(rows[2].key).toContain('vf-');
    expect(rows[3].key).toContain('file-');
  });
});
