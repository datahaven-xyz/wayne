import { createReadStream } from 'node:fs';
import { join } from 'node:path';
import { LocalWallet } from '@storagehub-sdk/core';
import type { MspClient } from '@storagehub-sdk/msp-client';
import { beforeAll, describe, expect, it } from 'vitest';
import { mspService } from '../../../src/services/mspService/mspService';

const chainId = 1;
const TEST_PK =
  '0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80';

describe.skip('DH SDK', () => {
  let client: Awaited<ReturnType<typeof mspService.createClient>>;

  beforeAll(async () => {
    // client = await mspService.createMockClient();
    client = undefined as unknown as MspClient;
  });
  describe('MSP Client', async () => {
    it('client', async () => {
      expect(client).toBeDefined();
      expect(client).toMatchSnapshot();
    });

    it('health', async () => {
      const result = await client.getHealth();
      expect(result).toMatchSnapshot({
        lastChecked: expect.stringMatching(
          /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d+Z$/,
        ),
      });
    });

    it('method list', async () => {
      const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client));

      expect(methods).toMatchSnapshot('MSP_CLIENT_METHODS');
    });

    it('nonce', async () => {
      const result = await client.getNonce(
        '0x1234567890123456789012345678901234567890',
        chainId,
      );
      expect(result).toMatchSnapshot('MSP_NONCE');
    });

    it('listBuckets without auth', async () => {
      (client as unknown as { token?: string }).token = undefined;

      await expect(client.listBuckets()).rejects.toMatchObject({
        name: 'HttpError',
        status: 400,
        message: expect.stringContaining('GET http://127.0.0.1:8080/buckets'),
      });

      await expect(client.listBuckets()).rejects.toHaveProperty(
        'body',
        'Header of type `authorization` was missing',
      );
    });

    it('listBuckets with fake token', async () => {
      client.setToken('fake-token');

      await expect(client.listBuckets()).rejects.toMatchObject({
        name: 'HttpError',
        status: 401,
        message: expect.stringContaining('GET http://127.0.0.1:8080/buckets'),
      });

      await expect(client.listBuckets()).rejects.toHaveProperty('body', {
        error: 'JWT decode error: InvalidToken',
      });
    });

    // it('setToken and withAuth behavior', () => {
    //   // no token yields passthrough
    //   (client as unknown as { token?: string }).token = undefined;
    //   expect(client.withAuth()).toBeUndefined();

    //   client.setToken('test-token');
    //   const headers = client.withAuth();
    //   expect(headers).toEqual({ Authorization: 'Bearer test-token' });

    //   const merged = client.withAuth({ 'X-Test': '1' });
    //   expect(merged).toEqual({
    //     'X-Test': '1',
    //     Authorization: 'Bearer test-token',
    //   });
    // });

    // coerceToFormPart converts supported inputs into a Blob suitable for FormData uploads.
    // - string → Blob([string])
    // - Uint8Array / ArrayBuffer → Blob([bytes])
    // - Blob → returned as-is
    // it('coerceToFormPart returns a Blob for various inputs', async () => {
    //   // string
    //   const b1 = await client.coerceToFormPart('hello');
    //   expect(b1).toBeInstanceOf(Blob);

    //   // Uint8Array
    //   const b2 = await client.coerceToFormPart(new Uint8Array([1, 2, 3]));
    //   expect(b2).toBeInstanceOf(Blob);

    //   // ArrayBuffer
    //   const b3 = await client.coerceToFormPart(
    //     new Uint8Array([4, 5, 6]).buffer,
    //   );
    //   expect(b3).toBeInstanceOf(Blob);

    //   // Blob passthrough
    //   const original = new Blob([new Uint8Array([7, 8])]);
    //   const b4 = await client.coerceToFormPart(original);
    //   expect(b4).toBe(original);
    // });

    it('authenticate via nonce + verify and set token', async () => {
      const wallet = LocalWallet.fromPrivateKey(TEST_PK);
      const address = await wallet.getAddress();

      const { message } = (await mspService.getNonce(
        client,
        address,
        chainId,
      )) as {
        message: string;
      };
      const signature = await wallet.signMessage(message);
      const verified = (await mspService.verifySignature(
        client,
        message,
        signature,
      )) as {
        token: string;
        user?: unknown;
      };

      expect(typeof verified.token).toBe('string');
      client.setToken(verified.token);

      expect(verified).toMatchSnapshot('MSP_SIGNATURE_VERIFY');
      expect({ message }).toMatchSnapshot('MSP_NONCE');
    });

    it('listBuckets with valid auth', async () => {
      const result = await client.listBuckets();
      expect(result).toMatchSnapshot('MSP_LIST_BUCKETS');
    });
    it('getBucket', async () => {
      const result = await client.getBucket('test-bucket');
      expect(result).toMatchSnapshot('MSP_GET_BUCKET');
    });
    it('getFiles', async () => {
      const result = await client.getFiles('test-bucket');
      expect(result).toMatchSnapshot('MSP_GET_FILES');
    });

    it('getFiles in Thesis folder', async () => {
      const result = await client.getFiles('test-bucket', { path: 'Thesis' });
      expect(result).toMatchSnapshot('MSP_GET_FILES_THESES');
    });

    it('downloadByKey', async () => {
      // Using a file key from the getFiles test data (README.md)
      const fileKey =
        'e901c8d212325fe2f18964fd2ea6e7375e2f90835b638ddb3c08692edd7840f7';
      const result = await client.downloadByKey(fileKey);

      expect(result).toHaveProperty('stream');
      expect(result.stream).toBeInstanceOf(ReadableStream);
      expect(result).toHaveProperty('status', 200);
      expect(result).toHaveProperty('contentType', 'application/octet-stream');
      expect(result).toHaveProperty('contentRange', null); // not sure
      expect(result).toHaveProperty('contentLength', null); // not sure

      // Read the entire stream
      const reader = result.stream.getReader();
      const chunks: Uint8Array[] = [];
      let done = false;

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          chunks.push(value);
        }
      }

      // Combine all chunks into a single buffer
      const totalLength = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
      const fileBuffer = new Uint8Array(totalLength);
      let offset = 0;
      for (const chunk of chunks) {
        fileBuffer.set(chunk, offset);
        offset += chunk.length;
      }

      // Convert to string to see the content
      const fileContent = new TextDecoder().decode(fileBuffer);
      expect(fileContent).toBe('Mock file content for download');

      // Save the downloaded README.md file
      // const outputPath = join(process.cwd(), 'downloaded-README.md');
      // writeFileSync(outputPath, fileBuffer);
    });

    it('downloadByLocation', async () => {
      // Using a file location path from the getFiles test data
      const bucketId = 'test-bucket';
      const filePath = 'README.md';
      const result = await client.downloadByLocation(bucketId, filePath);

      expect(result).toHaveProperty('stream');
      expect(result.stream).toBeInstanceOf(ReadableStream);
      expect(result).toHaveProperty('status', 200);
      expect(result).toHaveProperty('contentType', 'application/octet-stream');
      expect(result).toHaveProperty('contentRange', null); // not sure
      expect(result).toHaveProperty('contentLength', null); // not sure

      // Read the entire stream
      const reader = result.stream.getReader();
      const chunks: Uint8Array[] = [];
      let done = false;

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          chunks.push(value);
        }
      }

      // Combine all chunks into a single buffer
      const totalLength = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
      const fileBuffer = new Uint8Array(totalLength);
      let offset = 0;
      for (const chunk of chunks) {
        fileBuffer.set(chunk, offset);
        offset += chunk.length;
      }

      // Convert to string to see the content
      const fileContent = new TextDecoder().decode(fileBuffer);
      expect(fileContent).toBe('Mock file content for download');
    });

    it('uploadFile', async () => {
      const testFilePath = join(
        process.cwd(),
        'tests/integration/data/hello.txt',
      );

      // Upload
      const bucketId = 'test-bucket';
      const fileKey = '0xFileKey';
      const receipt = await client.uploadFile(
        bucketId,
        fileKey,
        createReadStream(testFilePath) as unknown as ReadableStream,
        '0x',
        '',
      );

      // Verify the upload was successful
      expect(receipt).toBeDefined();
      expect(receipt).toMatchSnapshot('MSP_UPLOAD_FILE');
    });
  });
});
