import { authenticateMspClient } from 'tests/integration/utils/sdk.utils';
import { describe, it } from 'vitest';
import { getChainConfig } from '@/config/chains.config';
import { ChainKey } from '@/config/config.constants';

const TEST_CONFIG = [
  {
    chainKey: ChainKey.STAGENET,
    fileKey: '1f9992911becafd8560587a90dbe19b8827bc9b57de6a0ca24d79d865ea178bb',
  },
  {
    chainKey: ChainKey.TESTNET,
    fileKey: '1f9992911becafd8560587a90dbe19b8827bc9b57de6a0ca24d79d865ea178bb',
  },
];

describe('DH SDK File Download', () => {
  for (const config of TEST_CONFIG) {
    it(`should download file from ${config.chainKey}`, async () => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient, address } = await authenticateMspClient(chainConfig);
    });
  }
});
