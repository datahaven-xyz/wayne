import { authenticateMspClient } from 'tests/integration/utils/sdk.utils';
import { describe, expect, it } from 'vitest';
import { getChainConfig } from '@/config/chains.config';
import { ChainKey } from '@/config/config.constants';
import { mspService } from '@/services/mspService';

type TestConfig = {
  chainKey: ChainKey;
  fileKey: string;
  fingerprint: string;
  bucketId: string;
  name: string | undefined;
  location: string;
  size: number;
  isPublic: boolean;
  uploadedAt: Date;
};

const TEST_CONFIG: TestConfig[] = [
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

// Transform TEST_CONFIG to array of arrays for describe.for
const TEST_CONFIG_ARRAY: [TestConfig][] = TEST_CONFIG.map(
  (config) => [config] as [TestConfig],
);

describe('MSP Service', () => {
  describe.for(TEST_CONFIG_ARRAY)(
    ([config]: [TestConfig]) => `File Info from ${config.chainKey}`,
    ([config]: [TestConfig]) => {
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
    },
  );

  describe.for(TEST_CONFIG_ARRAY)(
    ([config]: [TestConfig]) => `File Download from ${config.chainKey}`,
    ([config]: [TestConfig]) => {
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
    },
  );

  describe.for(TEST_CONFIG_ARRAY)(
    ([config]: [TestConfig]) => `Health from ${config.chainKey}`,
    ([config]: [TestConfig]) => {
      it(`should get health status from ${config.chainKey}`, async () => {
        const chainConfig = getChainConfig(config.chainKey);
        const { mspClient } = await authenticateMspClient(chainConfig);

        expect(mspClient).toBeDefined();

        const health = await mspService.getHealth(mspClient);

        expect(health).toBeDefined();
        expect(health.status).toBeDefined();
        expect(typeof health.status).toBe('string');
      });
    },
  );

  describe.for(TEST_CONFIG_ARRAY)(
    ([config]: [TestConfig]) => `MSP Info from ${config.chainKey}`,
    ([config]: [TestConfig]) => {
      it(`should get MSP info from ${config.chainKey}`, async () => {
        const chainConfig = getChainConfig(config.chainKey);
        const { mspClient } = await authenticateMspClient(chainConfig);

        expect(mspClient).toBeDefined();

        const info = await mspService.getInfo(mspClient);

        expect(info).toBeDefined();
        expect(info.client).toBeDefined();
        expect(info.version).toBeDefined();
        expect(info.mspId).toBeDefined();
        expect(info.multiaddresses).toBeDefined();
        expect(Array.isArray(info.multiaddresses)).toBe(true);
        expect(info.ownerAccount).toBeDefined();
        expect(info.paymentAccount).toBeDefined();
        expect(info.status).toBeDefined();
        expect(info.activeSince).toBeDefined();
        expect(typeof info.activeSince).toBe('number');
        expect(info.uptime).toBeDefined();
      });
    },
  );

  describe.for(TEST_CONFIG_ARRAY)(
    ([config]: [TestConfig]) => `Payment Streams from ${config.chainKey}`,
    ([config]: [TestConfig]) => {
      it(`should get payment streams from ${config.chainKey}`, async () => {
        const chainConfig = getChainConfig(config.chainKey);
        const { mspClient } = await authenticateMspClient(chainConfig);

        expect(mspClient).toBeDefined();

        const result = await mspService.getPaymentStreams(mspClient);

        expect(result).toBeDefined();
        expect(result.streams).toBeDefined();
        expect(Array.isArray(result.streams)).toBe(true);
        result.streams.forEach((stream) => {
          expect(stream.provider).toBeDefined();
          expect(stream.providerType).toBeDefined();
          expect(['msp', 'bsp']).toContain(stream.providerType);
          expect(stream.totalAmountPaid).toBeDefined();
          expect(stream.costPerTick).toBeDefined();
        });
      });
    },
  );

  describe.for(TEST_CONFIG_ARRAY)(
    ([config]: [TestConfig]) => `Value Propositions from ${config.chainKey}`,
    ([config]: [TestConfig]) => {
      it(`should get value propositions from ${config.chainKey}`, async () => {
        const chainConfig = getChainConfig(config.chainKey);
        const { mspClient } = await authenticateMspClient(chainConfig);

        expect(mspClient).toBeDefined();

        const valuePropositions =
          await mspService.getValuePropositions(mspClient);

        expect(valuePropositions).toBeDefined();
        expect(Array.isArray(valuePropositions)).toBe(true);
        valuePropositions.forEach((vp) => {
          expect(vp.id).toBeDefined();
          expect(vp.valueProp).toBeDefined();
          expect(vp.valueProp.pricePerGbPerBlock).toBeDefined();
          expect(typeof vp.valueProp.pricePerGbPerBlock).toBe('number');
          expect(vp.valueProp.commitment).toBeDefined();
          expect(Array.isArray(vp.valueProp.commitment)).toBe(true);
          expect(vp.valueProp.bucketDataLimit).toBeDefined();
          expect(typeof vp.valueProp.bucketDataLimit).toBe('number');
          expect(vp.valueProp.available).toBeDefined();
          expect(typeof vp.valueProp.available).toBe('boolean');
        });
      });
    },
  );

  describe.for(TEST_CONFIG_ARRAY)(
    ([config]: [TestConfig]) => `Profile from ${config.chainKey}`,
    ([config]: [TestConfig]) => {
      it(`should get user profile from ${config.chainKey}`, async () => {
        const chainConfig = getChainConfig(config.chainKey);
        const { mspClient, address } = await authenticateMspClient(chainConfig);

        expect(mspClient).toBeDefined();
        expect(address).toBeDefined();

        const profile = await mspService.getProfile(mspClient);

        expect(profile).toBeDefined();
        expect(profile.address).toBeDefined();
        expect(profile.address).toBe(address);
      });
    },
  );

  describe.for(TEST_CONFIG_ARRAY)(
    ([config]: [TestConfig]) => `Bucket List from ${config.chainKey}`,
    ([config]: [TestConfig]) => {
      it(`should get bucket list from ${config.chainKey}`, async () => {
        const chainConfig = getChainConfig(config.chainKey);
        const { mspClient } = await authenticateMspClient(chainConfig);

        expect(mspClient).toBeDefined();

        const buckets = await mspService.getBucketList(mspClient);

        expect(buckets).toBeDefined();
        expect(Array.isArray(buckets)).toBe(true);
        buckets.forEach((bucket) => {
          expect(bucket.bucketId).toBeDefined();
          expect(bucket.name).toBeDefined();
          expect(typeof bucket.isPublic).toBe('boolean');
          expect(typeof bucket.fileCount).toBe('number');
          expect(bucket.root).toBeDefined();
          expect(typeof bucket.sizeBytes).toBe('number');
          expect(bucket.valuePropId).toBeDefined();
        });
      });
    },
  );

  describe('Bucket Info', () => {
    TEST_CONFIG.forEach((config) => {
      describe(`from ${config.chainKey}`, () => {
        it(`should get bucket info from ${config.chainKey}`, async () => {
          const chainConfig = getChainConfig(config.chainKey);
          const { mspClient } = await authenticateMspClient(chainConfig);

          expect(mspClient).toBeDefined();

          const bucket = await mspService.getBucket(mspClient, config.bucketId);

          expect(bucket).toBeDefined();
          expect(bucket).toMatchSnapshot(`bucket-${config.chainKey}`);
        });
      });
    });
  });

  describe('File List', () => {
    TEST_CONFIG.forEach((config) => {
      describe(`from ${config.chainKey}`, () => {
        it(`should get file list from ${config.chainKey}`, async () => {
          const chainConfig = getChainConfig(config.chainKey);
          const { mspClient } = await authenticateMspClient(chainConfig);

          expect(mspClient).toBeDefined();

          const files = await mspService.getFileList(
            mspClient,
            config.bucketId,
          );

          expect(files).toBeDefined();
          expect(files).toMatchSnapshot(`fileList-${config.chainKey}`);
        });
      });
    });
  });
});
