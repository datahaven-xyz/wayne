import type { CandidateIdentity } from '@/hooks/chain/substrate/useIdentities';

export function ellipsis(address?: string, pre = 10, post = 8): string {
  if (!address) {
    return '';
  }

  return `${address.slice(0, pre)}...${post ? address.slice(post * -1) : ''}`;
}

export function candidateDisplay(
  identity: CandidateIdentity,
  address?: string,
  pre?: number,
  post?: number,
): string {
  return identity?.display || ellipsis(address, pre, post);
}

export function isAddressEqual(addressA?: string, addressB?: string): boolean {
  return addressA?.toLowerCase() === addressB?.toLowerCase();
}
