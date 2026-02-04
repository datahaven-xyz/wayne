import type { ChainKey } from '@/config/config.constants';

export function getNewChainKeyRoute(
  pathname: string,
  currentKey: ChainKey,
  newKey: ChainKey,
): string {
  let newPath = pathname.replace(`/${currentKey}`, `/${newKey}`);

  // If the path has segments after the chain key, truncate to just the first segment
  // Examples:
  // /stagenet/buckets/someId/someFolder -> /local/buckets
  // /stagenet/settings -> /local/settings
  // /stagenet/payments -> /local/payments
  const pathSegments = newPath.split('/').filter(Boolean);
  if (pathSegments.length > 2) {
    // Keep only: /{newChainKey}/{firstSegment}
    newPath = `/${pathSegments[0]}/${pathSegments[1]}`;
  }

  return newPath;
}
