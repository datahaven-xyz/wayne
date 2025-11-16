import { authenticateMspClient } from 'tests/integration/utils/sdk.utils';
import { describe, expect, it } from 'vitest';
import { getChainConfig } from '@/config/chains.config';
import { ChainKey } from '@/config/config.constants';
import { mspService } from '@/services/mspService';

const TEST_CONFIG = [
  {
    chainKey: ChainKey.STAGENET,
    fileKey: '1f9992911becafd8560587a90dbe19b8827bc9b57de6a0ca24d79d865ea178bb',
    fingerprint:
      '287ea93c31d539d695a8e56e175392efc5280e2acfafb2001a6d02fd6315cbca',
    bucketId:
      '28f2427f8477a78d418854eeb20d6eb02e42943c6d3701c1d89492368a1246b4',
    name: undefined,
    location: 'mooonbeam-logo-full.png',
    size: 126151,
    isPublic: true,
    uploadedAt: new Date('2025-11-13T19:33:55.157Z'),
  },
  {
    chainKey: ChainKey.TESTNET,
    fileKey: '419cbd5ee575d98ba1b2eaf34c54f9dce06be5e9c0034da9fe1489a27c1c9aa4',
    fingerprint:
      'afc8b898a43fd36f19a281a8da58a1767bbe67e15cefd6ce93a08b4da72cdd4f',
    bucketId:
      '28f2427f8477a78d418854eeb20d6eb02e42943c6d3701c1d89492368a1246b4',
    name: undefined,
    location: 'orihime-bleach.gif',
    size: 1686951,
    isPublic: true,
    uploadedAt: new Date('2025-11-14T08:19:37.164Z'),
  },
];

describe('MSP Service', () => {
  describe('File Info', () => {
    for (const config of TEST_CONFIG) {
      it(`should get file info from ${config.chainKey}`, async () => {
        const chainConfig = getChainConfig(config.chainKey);
        const { mspClient, address } = await authenticateMspClient(chainConfig);

        expect(address).toBeDefined();
        expect(mspClient).toBeDefined();

        const fileInfo = await mspService.getFileInfo(
          mspClient,
          config.bucketId,
          config.fileKey,
        );
        expect(fileInfo).toBeDefined();
        expect(fileInfo.size).toBeGreaterThan(0);
        expect(fileInfo.location).toBeDefined();
        expect(fileInfo.location).toBe(config.location);
        expect(fileInfo.size).toBe(config.size);
        expect(fileInfo.isPublic).toBe(config.isPublic);
        expect(fileInfo.uploadedAt).toStrictEqual(config.uploadedAt);
        expect(fileInfo.fingerprint).toBe(config.fingerprint);
        expect(fileInfo.fileKey).toBe(config.fileKey);
        expect(fileInfo.bucketId).toBe(config.bucketId);
        expect(fileInfo.name).toBe(config.name);
      });
    }
  });
  describe('File Download', () => {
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
        expect(fileInfo).toBeDefined();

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
});
