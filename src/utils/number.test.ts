import { describe, expect, it } from 'vitest';
import {
  calculateBigIntPercentage,
  formatValue,
  getPercentage,
  toSafeNumber,
} from '@/utils/number';

describe('toSafeNumber', () => {
  it('returns undefined for falsy values', () => {
    expect(toSafeNumber(undefined)).toBeUndefined();
    expect(toSafeNumber('')).toBeUndefined();
  });

  it('converts valid string numbers', () => {
    expect(toSafeNumber('0')).toBe(0);
    expect(toSafeNumber('123')).toBe(123);
    expect(toSafeNumber('1000000')).toBe(1000000);
  });

  it('handles negative numbers', () => {
    expect(toSafeNumber('-100')).toBe(-100);
    expect(toSafeNumber('-1')).toBe(-1);
  });

  it('caps values at MAX_SAFE_INTEGER', () => {
    const maxSafe = Number.MAX_SAFE_INTEGER;
    const aboveMax = (BigInt(maxSafe) + 1n).toString();

    expect(toSafeNumber(aboveMax)).toBe(maxSafe);
    expect(toSafeNumber('99999999999999999999')).toBe(maxSafe);
  });

  it('handles values at MAX_SAFE_INTEGER boundary', () => {
    const maxSafe = Number.MAX_SAFE_INTEGER;
    expect(toSafeNumber(maxSafe.toString())).toBe(maxSafe);
  });

  it('falls back to Number() for non-bigint strings', () => {
    expect(toSafeNumber('123.45')).toBe(123.45);
    expect(toSafeNumber('1e5')).toBe(100000);
  });
});

describe('calculateBigIntPercentage', () => {
  it('returns undefined for missing inputs', () => {
    expect(calculateBigIntPercentage(undefined, '100')).toBeUndefined();
    expect(calculateBigIntPercentage('50', undefined)).toBeUndefined();
    expect(calculateBigIntPercentage(undefined, undefined)).toBeUndefined();
    expect(calculateBigIntPercentage('', '100')).toBeUndefined();
    expect(calculateBigIntPercentage('50', '')).toBeUndefined();
  });

  it('returns 0 when total is 0', () => {
    expect(calculateBigIntPercentage('0', '0')).toBe(0);
    expect(calculateBigIntPercentage('100', '0')).toBe(0);
  });

  it('calculates correct percentages', () => {
    expect(calculateBigIntPercentage('50', '100')).toBe(50);
    expect(calculateBigIntPercentage('25', '100')).toBe(25);
    expect(calculateBigIntPercentage('100', '100')).toBe(100);
    expect(calculateBigIntPercentage('0', '100')).toBe(0);
  });

  it('handles large bigint values', () => {
    const largeUsed = '185008645587';
    const largeTotal = '186560712655';
    const result = calculateBigIntPercentage(largeUsed, largeTotal);

    expect(result).toBe(99); // 99.16% truncated to 99
  });

  it('truncates decimal percentages (bigint division)', () => {
    // 1/3 = 33.33...% -> 33 (truncated)
    expect(calculateBigIntPercentage('1', '3')).toBe(33);
    // 2/3 = 66.66...% -> 66 (truncated)
    expect(calculateBigIntPercentage('2', '3')).toBe(66);
  });

  it('returns undefined for invalid bigint strings', () => {
    expect(calculateBigIntPercentage('abc', '100')).toBeUndefined();
    expect(calculateBigIntPercentage('50', 'xyz')).toBeUndefined();
    expect(calculateBigIntPercentage('12.5', '100')).toBeUndefined();
  });
});

describe('getPercentage', () => {
  it('calculates correct percentages', () => {
    expect(getPercentage(50, 100)).toBe(50);
    expect(getPercentage(25, 200)).toBe(12.5);
    expect(getPercentage(100, 100)).toBe(100);
    expect(getPercentage(0, 100)).toBe(0);
  });

  it('returns 50 when both val and total are 0', () => {
    expect(getPercentage(0, 0)).toBe(50);
  });

  it('throws when total is 0 but val is not', () => {
    expect(() => getPercentage(50, 0)).toThrow("Total can't be 0");
    expect(() => getPercentage(1, 0)).toThrow("Total can't be 0");
  });
});

describe('formatValue', () => {
  it('formats numbers with default options', () => {
    expect(formatValue(1234.5678)).toBe('1,234.57');
    expect(formatValue(0)).toBe('0');
    expect(formatValue(1000000)).toBe('1,000,000');
  });

  it('returns raw string when raw=true', () => {
    expect(formatValue(1234.5678, undefined, true)).toBe('1234.5678');
    expect(formatValue('9999.123', undefined, true)).toBe('9999.123');
  });

  it('respects maxDecimals parameter', () => {
    expect(formatValue(1234.5678, 0)).toBe('1,235');
    expect(formatValue(1234.5678, 1)).toBe('1,234.6');
    expect(formatValue(1234.5678, 4)).toBe('1,234.5678');
  });

  it('respects locale parameter', () => {
    expect(formatValue(1234.56, 2, false, 'de')).toBe('1.234,56');
    expect(formatValue(1234.56, 2, false, 'fr')).toBe('1\u202f234,56');
  });

  it('uses compact notation when compact=true and value > 100', () => {
    expect(formatValue(1000, undefined, false, 'en', true)).toBe('1K');
    expect(formatValue(1500000, undefined, false, 'en', true)).toBe('1.5M');
    expect(formatValue(50, undefined, false, 'en', true)).toBe('50'); // Below 100, not compact
  });

  it('handles Big.js instances', () => {
    const Big = require('big.js');
    expect(formatValue(new Big('1234.56'), 2)).toBe('1,234.56');
  });

  it('handles string inputs', () => {
    expect(formatValue('9876.54', 2)).toBe('9,876.54');
  });
});
