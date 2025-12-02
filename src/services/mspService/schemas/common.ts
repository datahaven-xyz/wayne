import z from 'zod';

export const hexPrefixedStringSchema = z.custom<`0x${string}`>(
  (value) => typeof value === 'string' && /^0x[a-fA-F0-9]+$/.test(value),
  {
    message: 'Expected a hex string starting with 0x',
  },
);
