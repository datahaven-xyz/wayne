import {
  authenticateMspClient,
  readStreamBytes,
} from 'tests/integration/utils/sdk.utils';
import type { Address } from 'viem';
import { describe, expect, it } from 'vitest';
import { getChainConfig } from '@/config/chains.config';
import { ChainKey } from '@/config/config.constants';
import { MspService } from '@/services/mspService';
import type {
  DappBucket,
  DappPaymentStream,
  DappValuePreposition,
} from '@/services/mspService/types';

type TestConfig = {
  chainKey: ChainKey;
  fileKey: Address;
  fingerprint: Address;
  bucketId: Address;
  name: string | undefined;
  location: string;
  size: bigint;
  isPublic: boolean;
  uploadedAt: Date;
  bucketName?: string;
};

const TEST_CONFIG: TestConfig[] = [
  {
    bucketName: 'integration-tests-DO_NOT_DELETE',
    chainKey: ChainKey.STAGENET,
    fileKey:
      '0x48301bb1ca8d91c91dcf5b7d92dcace8496660c92ff35d89e75c3693e4a1be7c',
    fingerprint:
      '0x7f5bcbf2a612b979ab7c65a98ff6e157416342ce44217d2269ad619151f2f0e3',
    bucketId:
      '0x7e581d8a289d562c209197863cbc82ece447427fe425ce261e791777c31bea83',
    name: undefined,
    location: 'bleach second.gif',
    size: 32003n,
    isPublic: true,
    uploadedAt: new Date('2025-12-15T18:22:37.090Z'),
  },
  {
    bucketName: 'integration-tests-DO_NOT_DELETE',
    chainKey: ChainKey.TESTNET,
    fileKey:
      '0x84385cec98aa4e30381be5c0d7bbed7b779c856f777db4b5ea9d0d3778c0df61',
    fingerprint:
      '0xafc8b898a43fd36f19a281a8da58a1767bbe67e15cefd6ce93a08b4da72cdd4f',
    bucketId:
      '0x7e581d8a289d562c209197863cbc82ece447427fe425ce261e791777c31bea83',
    name: undefined,
    location: 'orihime-bleach.gif',
    size: 1686951n,
    isPublic: true,
    uploadedAt: new Date('2025-12-15T17:37:37.588Z'),
  },
];

const TEST_CONFIG_WITH_NAMES = TEST_CONFIG.map(
  (config) => [config.chainKey, config] as [ChainKey, TestConfig],
);
const TEST_TIMEOUT = 1000 * 60 * 5;

describe('MSP Service', { timeout: 300_000 }, () => {
  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get file info from %s',
    async (_chainKey, config) => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient, address } = await authenticateMspClient(chainConfig);
      const service = new MspService(mspClient);

      expect(address).toBeDefined();
      expect(mspClient).toBeDefined();

      const buckets = await service.listBuckets();

      console.log(`* [${config.chainKey}] Buckets: `, buckets);

      const files = await service.getFileList(config.bucketId);

      console.log(`* [${config.chainKey}] Files:`, files);

      const fileInfo = await service.getFileInfo(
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
    TEST_TIMEOUT,
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should download file from %s',
    async (_chainKey, config) => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient, address } = await authenticateMspClient(chainConfig);
      const service = new MspService(mspClient);

      expect(address).toBeDefined();
      expect(mspClient).toBeDefined();

      const fileInfo = await service.getFileInfo(
        config.bucketId,
        config.fileKey,
      );
      expect(fileInfo).toBeDefined();

      const file = await service.downloadByKey(config.fileKey);

      expect(file).toBeDefined();
      expect(file.stream).toBeDefined();

      const { totalBytes } = await readStreamBytes(file);

      expect(totalBytes).toBeGreaterThan(0);
      expect(totalBytes).toBe(Number(fileInfo.size));
    },
    TEST_TIMEOUT,
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get health status from %s',
    async (_chainKey, config) => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient } = await authenticateMspClient(chainConfig);
      const service = new MspService(mspClient);

      expect(mspClient).toBeDefined();

      const health = await service.getHealthStatus();

      expect(health).toBeDefined();
      expect(health.status).toBeDefined();
      expect(typeof health.status).toBe('string');
    },
    TEST_TIMEOUT,
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get MSP info from %s',
    async (_chainKey, config) => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient } = await authenticateMspClient(chainConfig);
      const service = new MspService(mspClient);

      expect(mspClient).toBeDefined();

      const info = await service.getServiceInfo();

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
    TEST_TIMEOUT,
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get payment streams from %s',
    async (_chainKey, config) => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient } = await authenticateMspClient(chainConfig);
      const service = new MspService(mspClient);

      expect(mspClient).toBeDefined();

      const result = await service.listPaymentStreams();

      expect(result).toBeDefined();
      expect(result.streams).toBeDefined();
      expect(Array.isArray(result.streams)).toBe(true);
      result.streams.forEach((stream: DappPaymentStream) => {
        expect(stream.provider).toBeDefined();
        expect(stream.providerType).toBeDefined();
        expect(['msp', 'bsp']).toContain(stream.providerType);
        expect(stream.totalAmountPaid).toBeDefined();
        expect(stream.costPerTick).toBeDefined();
      });
    },
    TEST_TIMEOUT,
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get value propositions from %s',
    async (_chainKey, config) => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient } = await authenticateMspClient(chainConfig);
      const service = new MspService(mspClient);

      expect(mspClient).toBeDefined();

      const valuePropositions = await service.listValuePropositions();

      expect(valuePropositions).toBeDefined();
      expect(Array.isArray(valuePropositions)).toBe(true);
      valuePropositions.forEach((vp: DappValuePreposition) => {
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
    TEST_TIMEOUT,
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get user profile from %s',
    async (_chainKey, config) => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient, address } = await authenticateMspClient(chainConfig);
      const service = new MspService(mspClient);

      expect(mspClient).toBeDefined();
      expect(address).toBeDefined();

      const profile = await service.getUserProfile();

      expect(profile).toBeDefined();
      expect(profile.address).toBeDefined();
      expect(profile.address).toBe(address);
    },
    TEST_TIMEOUT,
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get bucket list from %s',
    async (_chainKey, config) => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient } = await authenticateMspClient(chainConfig);
      const service = new MspService(mspClient);

      expect(mspClient).toBeDefined();

      const buckets = await service.listBuckets();

      expect(buckets).toBeDefined();
      expect(Array.isArray(buckets)).toBe(true);
      buckets.forEach((bucket: DappBucket) => {
        expect(bucket.bucketId).toBeDefined();
        expect(bucket.name).toBeDefined();
        expect(typeof bucket.isPublic).toBe('boolean');
        expect(typeof bucket.fileCount).toBe('number');
        expect(bucket.root).toBeDefined();
        expect(typeof bucket.sizeBytes).toBe('number');
        expect(bucket.valuePropId).toBeDefined();
      });
    },
    TEST_TIMEOUT,
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get bucket info from %s',
    async (_chainKey, config) => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient } = await authenticateMspClient(chainConfig);
      const service = new MspService(mspClient);

      expect(mspClient).toBeDefined();

      const bucket = await service.getBucketById(config.bucketId);

      expect(bucket).toBeTruthy();
      expect(bucket).not.toBeNull();
      expect(bucket!).toMatchSnapshot(`bucket-${config.chainKey}`);
    },
    TEST_TIMEOUT,
  );

  it.each(TEST_CONFIG_WITH_NAMES)(
    'should get file list from %s',
    async (_chainKey, config) => {
      const chainConfig = getChainConfig(config.chainKey);
      const { mspClient } = await authenticateMspClient(chainConfig);
      const service = new MspService(mspClient);

      expect(mspClient).toBeDefined();

      const files = await service.getFileList(config.bucketId);

      expect(files).toBeDefined();
      expect(files).toMatchSnapshot(`fileList-${config.chainKey}`);
    },
    TEST_TIMEOUT,
  );
});
