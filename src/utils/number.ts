import Big from 'big.js';

/**
 * Safely converts a string to a number, capping at MAX_SAFE_INTEGER.
 * Returns undefined if the value is falsy or conversion fails.
 */
export function toSafeNumber(value?: string): number | undefined {
  if (!value) {
    return undefined;
  }

  try {
    const bigValue = BigInt(value);
    if (bigValue > BigInt(Number.MAX_SAFE_INTEGER)) {
      return Number.MAX_SAFE_INTEGER;
    }

    return Number(bigValue);
  } catch (error) {
    console.warn('Failed to parse numeric chain value', error);
    return Number(value);
  }
}

/**
 * Calculates percentage from two bigint values.
 * Returns undefined if inputs are invalid, 0 if total is 0.
 */
export function calculateBigIntPercentage(
  used?: string,
  total?: string,
): number | undefined {
  if (!used || !total) {
    return undefined;
  }

  try {
    const totalBigInt = BigInt(total);
    const usedBigInt = BigInt(used);
    if (totalBigInt === 0n) {
      return 0;
    }

    return Number((usedBigInt * 100n) / totalBigInt);
  } catch {
    return undefined;
  }
}

// ts-unused-exports:disable-next-line
export function getPercentage(val: number, total: number) {
  if (total === 0 && val === 0) {
    return 50;
  }

  if (total === 0) {
    throw new Error("Total can't be 0");
  }

  return (val / total) * 100;
}

export function formatValue(
  value: Big | string | number,
  maxDecimals?: number,
  raw = false,
  locale = 'en',
  compact = false,
): string {
  const big = new Big(value);

  if (raw) {
    return big.toString();
  }

  const number = big.toNumber();
  const standardDecimalLogic = number
    ? number > 1
      ? 2
      : Math.ceil(Math.abs(Math.log10(number))) + 3
    : undefined;

  if (compact && number > 100) {
    const formatter = Intl.NumberFormat(locale, {
      notation: 'compact',
      maximumFractionDigits: 2,
    });
    return `${formatter.format(Number(number))}`;
  }

  return number.toLocaleString(locale, {
    maximumFractionDigits: maxDecimals ?? standardDecimalLogic,
  });
}
