import { afterEach, beforeEach, describe, expect, test } from 'vitest';

import {
  BUCKET_ENV_KEYS,
  getDeterministicBucketName,
} from '../e2e/utils/buckets';

const ENV_KEYS = [...BUCKET_ENV_KEYS];

type EnvKey = (typeof BUCKET_ENV_KEYS)[number];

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

    expect(getDeterministicBucketName()).toBe('manual-bucket');
  });

  test('builds remote bucket using E2E_BRANCH_NAME', () => {
    process.env.E2E_BRANCH_NAME = 'feature-a';

    expect(getDeterministicBucketName()).toBe('e2e_feature-a');
  });

  test('falls back through additional branch env vars', () => {
    process.env.GITHUB_HEAD_REF = 'feature';

    expect(getDeterministicBucketName()).toBe('e2e_feature');
  });

  test('returns local bucket name when branch env is missing', () => {
    expect(getDeterministicBucketName()).toBe('e2e_local');
  });

  test('truncates overly long bucket names to the max length', () => {
    process.env.BRANCH_NAME = 'x'.repeat(60);

    const expected = `e2e_${'x'.repeat(60)}`.slice(0, 48);
    expect(getDeterministicBucketName()).toBe(expected);
  });
});
