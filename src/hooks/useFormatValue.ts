import { isUndefined } from '@polkadot/util';
import type Big from 'big.js';
import { formatValue } from '@/utils/number';

export function useFormatValue({
  value,
  maxDecimals,
  raw = false,
  locale = 'en',
  compact = false,
}: {
  value: Big | string | number | undefined;
  maxDecimals?: number;
  raw?: boolean;
  locale?: string;
  compact?: boolean;
}): string | undefined {
  if (isUndefined(value)) {
    return;
  }
  if (value === '') {
    return '';
  }

  return formatValue(value, maxDecimals, raw, locale, compact);
}
