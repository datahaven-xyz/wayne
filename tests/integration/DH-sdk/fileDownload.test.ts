import { authenticateMspClient } from 'tests/integration/utils/sdk.utils';
import { describe, expect, it } from 'vitest';
import { getChainConfig } from '@/config/chains.config';
import { ChainKey } from '@/config/config.constants';
import { mspService } from '@/services/mspService';

const TEST_CONFIG = [
  {
    chainKey: ChainKey.STAGENET,
    fileKey: '1f9992911becafd8560587a90dbe19b8827bc9b57de6a0ca24d79d865ea178bb',
    bucketId:
      '28f2427f8477a78d418854eeb20d6eb02e42943c6d3701c1d89492368a1246b4',
    location: 'mooonbeam-logo-full.png',
  },
  {
    chainKey: ChainKey.TESTNET,
    fileKey: '419cbd5ee575d98ba1b2eaf34c54f9dce06be5e9c0034da9fe1489a27c1c9aa4',
    bucketId:
      '28f2427f8477a78d418854eeb20d6eb02e42943c6d3701c1d89492368a1246b4',
    location: 'orihime-bleach.gif',
  },
];

describe('DH SDK File Download', () => {
  for (const config of TEST_CONFIG) {
    it(`should download file from ${config.chainKey}`, async () => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient, address } = await authenticateMspClient(chainConfig);

      expect(address).toBeDefined();
      expect(mspClient).toBeDefined();

      const fileInfo = await mspService.getFileInfo(
        mspClient,
        config.bucketId,
        config.fileKey,
      );
      console.log('fileInfo = ', fileInfo);
      expect(fileInfo).toBeDefined();
      expect(fileInfo.size).toBeGreaterThan(0);
      expect(fileInfo.location).toBeDefined();
      expect(fileInfo.location).toBe(config.location);

      const file = await mspService.downloadByKey(mspClient, config.fileKey);

      expect(file).toBeDefined();
      expect(file.stream).toBeDefined();

      // Get a reader to consume the Web Stream
      const reader = file.stream.getReader();
      let totalBytes = 0;

      try {
        while (true) {
          // Read a chunk from the stream
          const { done, value } = await reader.read();

          if (done) {
            // The stream has finished
            break;
          }

          // value is a Uint8Array
          if (value) {
            totalBytes += value.length;
          }
        }

        console.log('totalBytes = ', totalBytes);

        // Verify we actually received some data
        expect(totalBytes).toBeGreaterThan(0);
        expect(totalBytes).toBe(fileInfo.size);
      } catch (streamError) {
        console.error('Error while reading stream: ', streamError);
        reader.releaseLock();
        throw streamError;
      }
    });
  }
});
