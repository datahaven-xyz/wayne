import { createReadStream, statSync } from 'node:fs';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { FileManager, initWasm } from '@storagehub-sdk/core';
import { beforeAll, describe, expect, it } from 'vitest';

describe.skip('DH SDK Core', () => {
  beforeAll(async () => {
    await initWasm();
  });

  describe('FileManager', () => {
    it('should generate fingerprint for hello.txt file', async () => {
      const filePath = join(process.cwd(), 'tests/integration/data/hello.txt');
      const size = statSync(filePath).size;
      const nodeStream = createReadStream(filePath);
      const webStream = Readable.toWeb(
        nodeStream,
      ) as unknown as ReadableStream<Uint8Array>;

      const fm = new FileManager({ size, stream: () => webStream });
      // Stream the file's contents, feed every 1 kB chunk into a new FileTrie, and return the resulting Merkle root.
      const fingerprint = await fm.getFingerprint();

      expect(fingerprint).toBeDefined();
      expect(fingerprint.toHex()).toBeDefined();
      expect(typeof fingerprint.toHex()).toBe('string');
      expect(fingerprint.toHex()).toMatchSnapshot('FILE_FINGERPRINT_HEX');
    });

    it('should generate consistent fingerprint for same file', async () => {
      const filePath = join(process.cwd(), 'tests/integration/data/hello.txt');
      const size = statSync(filePath).size;

      // Create two FileManager instances with the same file
      const nodeStream1 = createReadStream(filePath);
      const webStream1 = Readable.toWeb(
        nodeStream1,
      ) as unknown as ReadableStream<Uint8Array>;
      const fm1 = new FileManager({ size, stream: () => webStream1 });

      const nodeStream2 = createReadStream(filePath);
      const webStream2 = Readable.toWeb(
        nodeStream2,
      ) as unknown as ReadableStream<Uint8Array>;
      const fm2 = new FileManager({ size, stream: () => webStream2 });

      const fingerprint1 = await fm1.getFingerprint();
      const fingerprint2 = await fm2.getFingerprint();

      expect(fingerprint1).toBeDefined();
      expect(fingerprint2).toBeDefined();
      expect(fingerprint1.toHex()).toMatchSnapshot(
        'FILE_FINGERPRINT_CONSISTENT_1',
      );
      expect(fingerprint1.toHex()).toBe(fingerprint2.toHex());
    });
  });
});
