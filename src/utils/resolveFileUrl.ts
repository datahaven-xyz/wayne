import { getChainConfig } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { env } from '@/env.mjs';
import type { HexString } from '@/types/hex';

interface ResolveFileUrlParams {
  bucketId: HexString;
  chainKey: ChainKey;
  fileKey: HexString;
  isPublic: boolean;
}

/**
 * Returns the user-facing preview page URL for a file.
 * Route: /preview/{chainKey}/{bucketId}/{fileKey}
 */
export function resolvePreviewUrl({
  chainKey,
  bucketId,
  fileKey,
}: Pick<ResolveFileUrlParams, 'chainKey' | 'bucketId' | 'fileKey'>): string {
  return `/preview/${chainKey}/${bucketId}/${fileKey}`;
}

/**
 * Returns the backend download URL for a file.
 * Public files resolve to the direct MSP endpoint.
 * Private files resolve to the existing API route with auth.
 */
export function resolveDownloadUrl({
  chainKey,
  bucketId,
  fileKey,
  isPublic,
}: ResolveFileUrlParams): string {
  if (isPublic) {
    return getMspDownloadUrl(chainKey, fileKey);
  }

  return getCloudFrontUrl('download', chainKey, bucketId, fileKey);
}

/**
 * Returns the raw content URL for rendering a file in img/iframe/video elements.
 * Always routes through our API preview route to ensure Content-Disposition: inline
 * is set, which is required for browsers to render PDFs in iframes instead of downloading.
 */
export function resolveContentUrl({
  chainKey,
  bucketId,
  fileKey,
  isPublic,
}: ResolveFileUrlParams): string {
  if (isPublic) {
    return getMspDownloadUrl(chainKey, fileKey);
  }

  return getCloudFrontUrl('preview', chainKey, bucketId, fileKey);
}

function getMspDownloadUrl(chainKey: ChainKey, fileKey: string): string {
  return `${getChainConfig(chainKey).mspUrl}/download/${fileKey}`;
}

function getCloudFrontUrl(
  action: 'download' | 'preview',
  chainKey: ChainKey,
  bucketId: string,
  fileKey: string,
): string {
  const params = new URLSearchParams({
    chainKey,
    bucketId,
    fileKey,
    action,
  });

  return `${env.NEXT_PUBLIC_REOWN_PROJECT_URL}/api/dt/?${params.toString()}`;
}
