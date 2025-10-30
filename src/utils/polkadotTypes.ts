import { TypeRegistry } from '@polkadot/types';
import type { AccountId20, H256 } from '@polkadot/types/interfaces';
import type { Address } from 'viem';
import { formatBucketId } from '@/utils/bucketId';

export function createOwner(address: Address) {
  try {
    const registry = new TypeRegistry();
    return registry.createType('AccountId20', address) as AccountId20;
  } catch (error) {
    console.error('Create owner failed', error);
    console.log('address', address);
    throw error;
  }
}

export function createBucketIdH256(bucketId: string) {
  const fixedBucketId = formatBucketId(bucketId);
  try {
    const registry = new TypeRegistry();
    return registry.createType('H256', fixedBucketId) as H256;
  } catch (error) {
    console.error('Create bucket id failed', error);
    console.log('bucketId', bucketId);
    throw error;
  }
}
