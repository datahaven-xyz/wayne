import Big from 'big.js';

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
