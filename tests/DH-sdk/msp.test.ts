import { initWasm } from '@storagehub-sdk/core';
import { MspClient } from '@storagehub-sdk/msp-client';
import { beforeAll, describe, expect, it } from 'vitest';

const baseUrl = 'http://127.0.0.1:8080';
const chainId = 1;

describe('Polkadot Service', () => {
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
      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ msp.test.ts:29 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* result = ');
      console.log(result);
      console.log(
        '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
      );
      expect(result).toMatchSnapshot({
        lastChecked: expect.any(Date),
      });
    });
  });
});
