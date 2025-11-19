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

const TEST_CONFIG_WITH_NAMES = TEST_CONFIG.map(
  (config) => [config.chainKey, config] as [ChainKey, TestConfig],
);

describe('MSP Service', () => {
  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get file info from %s',
    async (_chainKey, config) => {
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
    },
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should download file from %s',
    async (_chainKey, config) => {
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

      const reader = file.stream.getReader();
      let totalBytes = 0;

      try {
        while (true) {
          const { done, value } = await reader.read();

          if (done) {
            break;
          }

          if (value) {
            totalBytes += value.length;
          }
        }

        expect(totalBytes).toBeGreaterThan(0);
        expect(totalBytes).toBe(fileInfo.size);
      } catch (streamError) {
        console.error('Error while reading stream: ', streamError);
        reader.releaseLock();
        throw streamError;
      }
    },
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get health status from %s',
    async (_chainKey, config) => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient } = await authenticateMspClient(chainConfig);

      expect(mspClient).toBeDefined();

      const health = await mspService.getHealth(mspClient);

      expect(health).toBeDefined();
      expect(health.status).toBeDefined();
      expect(typeof health.status).toBe('string');
    },
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get MSP info from %s',
    async (_chainKey, config) => {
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
    },
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get payment streams from %s',
    async (_chainKey, config) => {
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
    },
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get value propositions from %s',
    async (_chainKey, config) => {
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
    },
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get user profile from %s',
    async (_chainKey, config) => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient, address } = await authenticateMspClient(chainConfig);

      expect(mspClient).toBeDefined();
      expect(address).toBeDefined();

      const profile = await mspService.getProfile(mspClient);

      expect(profile).toBeDefined();
      expect(profile.address).toBeDefined();
      expect(profile.address).toBe(address);
    },
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get bucket list from %s',
    async (_chainKey, config) => {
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
    },
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get bucket info from %s',
    async (_chainKey, config) => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient } = await authenticateMspClient(chainConfig);

      expect(mspClient).toBeDefined();

      const bucket = await mspService.getBucket(mspClient, config.bucketId);

      expect(bucket).toBeDefined();
      expect(bucket).toMatchSnapshot(`bucket-${config.chainKey}`);
    },
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get file list from %s',
    async (_chainKey, config) => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient } = await authenticateMspClient(chainConfig);

      expect(mspClient).toBeDefined();

      const files = await mspService.getFileList(mspClient, config.bucketId);

      expect(files).toBeDefined();
      expect(files).toMatchSnapshot(`fileList-${config.chainKey}`);
    },
  );
});
