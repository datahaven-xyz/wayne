import { initWasm, LocalWallet } from '@storagehub-sdk/core';
import { MspClient } from '@storagehub-sdk/msp-client';
import { beforeAll, describe, expect, it } from 'vitest';

const baseUrl = 'http://127.0.0.1:8080';
const chainId = 1;
const TEST_PK =
  '0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80';

describe('DH SDK', () => {
  let client: MspClient;

  beforeAll(async () => {
    await initWasm();

    client = await MspClient.connect({ baseUrl });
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

    it('setToken and withAuth behavior', () => {
      // no token yields passthrough
      (client as unknown as { token?: string }).token = undefined;
      expect(client.withAuth()).toBeUndefined();

      client.setToken('test-token');
      const headers = client.withAuth();
      expect(headers).toEqual({ Authorization: 'Bearer test-token' });

      const merged = client.withAuth({ 'X-Test': '1' });
      expect(merged).toEqual({
        'X-Test': '1',
        Authorization: 'Bearer test-token',
      });
    });

    // coerceToFormPart converts supported inputs into a Blob suitable for FormData uploads.
    // - string → Blob([string])
    // - Uint8Array / ArrayBuffer → Blob([bytes])
    // - Blob → returned as-is
    it('coerceToFormPart returns a Blob for various inputs', async () => {
      // string
      const b1 = await client.coerceToFormPart('hello');
      expect(b1).toBeInstanceOf(Blob);

      // Uint8Array
      const b2 = await client.coerceToFormPart(new Uint8Array([1, 2, 3]));
      expect(b2).toBeInstanceOf(Blob);

      // ArrayBuffer
      const b3 = await client.coerceToFormPart(
        new Uint8Array([4, 5, 6]).buffer,
      );
      expect(b3).toBeInstanceOf(Blob);

      // Blob passthrough
      const original = new Blob([new Uint8Array([7, 8])]);
      const b4 = await client.coerceToFormPart(original);
      expect(b4).toBe(original);
    });

    it('authenticate via nonce + verify and set token', async () => {
      const wallet = LocalWallet.fromPrivateKey(TEST_PK);
      const address = await wallet.getAddress();

      const nonce = (await client.getNonce(address, chainId)) as {
        message: string;
      };
      const signature = await wallet.signMessage(nonce.message);
      const verified = (await client.verify(nonce.message, signature)) as {
        token: string;
        user?: unknown;
      };

      expect(typeof verified.token).toBe('string');
      client.setToken(verified.token);

      expect(verified).toMatchSnapshot('MSP_SIGNATURE_VERIFY');
      expect(nonce).toMatchSnapshot('MSP_NONCE');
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
  });
});
