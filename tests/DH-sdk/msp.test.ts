import { initWasm } from '@storagehub-sdk/core';
import { MspClient } from '@storagehub-sdk/msp-client';
import { beforeAll, describe, expect, it } from 'vitest';

const baseUrl = 'http://127.0.0.1:8080';
const chainId = 1;

describe('DH SDK', () => {
  let client: MspClient;

  beforeAll(async () => {
    await initWasm();

    client = await MspClient.connect({ baseUrl });
  });

  // afterAll(async () => {
  //   await polkadotService.disconnect();
  // });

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

      expect(methods).toMatchSnapshot();
    });
  });
});
