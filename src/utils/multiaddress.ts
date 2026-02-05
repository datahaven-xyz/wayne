import type { Codec } from '@polkadot/types/types';
import { u8aToString } from '@polkadot/util';

/**
 * Cleans a multiaddress string by removing null characters and trimming.
 */
function cleanMultiaddress(value: string | null | undefined): string {
  if (!value) {
    return '';
  }

  return value.split('\u0000').join('').trim();
}

/**
 * Decodes a multiaddress from Polkadot Codec bytes to a clean string.
 */
export function decodeMultiaddress(bytes: Codec): string {
  try {
    const decoded = u8aToString(bytes.toU8a());
    if (decoded) {
      return cleanMultiaddress(decoded);
    }
  } catch (error) {
    console.warn('Unable to decode multiaddress', error);
  }

  const human =
    (bytes.toHuman?.() as string | null | undefined) ?? bytes.toString();
  return cleanMultiaddress(human);
}
