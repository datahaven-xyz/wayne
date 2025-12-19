import { describe, expect, it } from 'vitest';
import { calculateUploadCost, getBlocksForDays } from './uploadCost';

const bytesPerGib = 1024n * 1024n * 1024n; // 1073741824 bytes = 1 GiB
const blockTimeSeconds = 6; // 6 seconds
const pricePerGbPerBlock = 18520000000;

describe('calculateUploadCost', () => {
  it('getBlocksForDays returns expected blocks and rounds up', () => {
    const blockTime = 6;
    expect(getBlocksForDays(1, blockTime)).toBe(14400n);
    expect(getBlocksForDays(7, blockTime)).toBe(100800n);
    expect(() => getBlocksForDays(0, blockTime)).toThrow();
    expect(() => getBlocksForDays(1, 0)).toThrow();
    expect(() => getBlocksForDays(1, -1)).toThrow();
    expect(() => getBlocksForDays(1, 1.5)).toThrow();
  });

  it('calculates exact costs for 1 GiB when periods divide evenly into blocks', () => {
    const costs = calculateUploadCost({
      fileSizeBytes: bytesPerGib,
      pricePerGbPerBlock,
      blockTimeSeconds,
    });

    const blocksPerDay = 86400 / blockTimeSeconds; // 14_400
    expect(costs.cost1d).toBe(BigInt(pricePerGbPerBlock * blocksPerDay));
    expect(costs.cost7d).toBe(BigInt(pricePerGbPerBlock * blocksPerDay * 7));
    expect(costs.cost30d).toBe(BigInt(pricePerGbPerBlock * blocksPerDay * 30));
  });

  it('calculates exact costs for 2181475 bytes', () => {
    const costs = calculateUploadCost({
      fileSizeBytes: 2181475,
      pricePerGbPerBlock,
      blockTimeSeconds,
    });

    expect(costs.cost1d).toBe(BigInt(541818518937n));
    expect(costs.cost7d).toBe(BigInt(3792729632557n));
    expect(costs.cost30d).toBe(BigInt(16254555568100n));
  });

  it('rounds up (ceil) for tiny files so cost is at least 1 unit when non-zero', () => {
    const costs = calculateUploadCost({
      fileSizeBytes: 1,
      pricePerGbPerBlock: 1,
      blockTimeSeconds: 6,
    });

    // For a 1-byte file, even 7/30 days won't exceed 1 GiB worth of byte-blocks,
    // so ceil stays at 1 unit for all these periods.
    expect(costs.cost1d).toBe(1n);
    expect(costs.cost7d).toBe(1n);
    expect(costs.cost30d).toBe(1n);
  });

  it('returns 0 for a zero-size file', () => {
    const costs = calculateUploadCost({
      fileSizeBytes: 0,
      pricePerGbPerBlock: 18520000000,
      blockTimeSeconds: 6,
    });

    expect(costs).toEqual({ cost1d: 0n, cost7d: 0n, cost30d: 0n });
  });

  it('throws on invalid inputs', () => {
    expect(() =>
      calculateUploadCost({
        fileSizeBytes: -1,
        pricePerGbPerBlock: 1,
        blockTimeSeconds: 6,
      }),
    ).toThrow();

    expect(() =>
      calculateUploadCost({
        fileSizeBytes: 1,
        pricePerGbPerBlock: 1,
        blockTimeSeconds: 0,
      }),
    ).toThrow();
  });
});
