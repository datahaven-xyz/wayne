import { afterEach, beforeEach, describe, expect, test } from 'vitest';

import { getDeterministicBucketName } from '../e2e/utils/buckets';

const ENV_KEYS = [
  'E2E_BUCKET_NAME',
  'E2E_BUCKET_KEY',
  'E2E_BRANCH_NAME',
  'BRANCH_NAME',
  'GITHUB_HEAD_REF',
  'GITHUB_REF_NAME',
  'GITHUB_ACTION_RUN_ID',
  'GITHUB_RUN_ID',
  'RUN_ID',
] as const;

type EnvKey = (typeof ENV_KEYS)[number];

type EnvSnapshot = Record<EnvKey, string | undefined>;

let snapshot: EnvSnapshot;

const restoreEnv = (): void => {
  ENV_KEYS.forEach((key) => {
    if (snapshot[key] === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = snapshot[key] as string;
    }
  });
};

describe('buckets util – deterministic name', () => {
  beforeEach(() => {
    snapshot = ENV_KEYS.reduce<EnvSnapshot>((acc, key) => {
      acc[key] = process.env[key];
      delete process.env[key];

      return acc;
    }, {} as EnvSnapshot);
  });

  afterEach(() => {
    restoreEnv();
  });

  test('returns explicit override when E2E_BUCKET_NAME is set', () => {
    process.env.E2E_BUCKET_NAME = 'manual-bucket';
    process.env.E2E_BUCKET_KEY = 'ignored';
    process.env.GITHUB_ACTION_RUN_ID = 'ignored';

    expect(getDeterministicBucketName()).toBe('manual-bucket');
  });

  test('builds remote bucket using E2E_BUCKET_KEY and action runner id', () => {
    process.env.E2E_BUCKET_KEY = 'feature-a';
    process.env.GITHUB_ACTION_RUN_ID = '9876';

    expect(getDeterministicBucketName()).toBe('e2e_feature-a_9876');
  });

  test('falls back through branch envs and runner ids', () => {
    process.env.BRANCH_NAME = 'main';
    process.env.GITHUB_RUN_ID = '12345';

    expect(getDeterministicBucketName()).toBe('e2e_main_12345');
  });

  test('returns local bucket name when runner id is missing', () => {
    process.env.E2E_BRANCH_NAME = 'dev';

    expect(getDeterministicBucketName()).toBe('e2e_local');
  });

  test('returns local bucket name when branch name is missing', () => {
    process.env.GITHUB_ACTION_RUN_ID = '999';

    expect(getDeterministicBucketName()).toBe('e2e_local');
  });

  test('uses RUN_ID fallback for runner detection', () => {
    process.env.GITHUB_HEAD_REF = 'feature';
    process.env.RUN_ID = '555';

    expect(getDeterministicBucketName()).toBe('e2e_feature_555');
  });

  test('truncates overly long bucket names to the max length', () => {
    process.env.E2E_BUCKET_KEY = 'x'.repeat(60);
    process.env.GITHUB_ACTION_RUN_ID = 'runner';

    const expected = `e2e_${'x'.repeat(60)}_runner`.slice(0, 48);
    expect(getDeterministicBucketName()).toBe(expected);
  });
});
