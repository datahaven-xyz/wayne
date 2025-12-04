import type { Address } from 'viem';

// ! buckets response returns IDs without 0x prefix but often it is needed
export function format0xPrefixId(bucketId: Address | string): Address {
  return bucketId.startsWith('0x')
    ? (bucketId as Address)
    : (`0x${bucketId}` as Address);
}

export function cleanBucketId(bucketId: Address | string): string {
  return bucketId.replace('0x', '');
}
