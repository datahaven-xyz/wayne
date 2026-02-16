interface ResolveFileUrlParams {
  fileKey: string;
  bucketId: string;
  isPublic: boolean;
  chainKey: string;
  mspBaseUrl: string;
}

/**
 * Returns the user-facing preview page URL for a file.
 * Route: /preview/{chainKey}/{bucketId}/{fileKey}
 */
export function resolvePreviewUrl(params: ResolveFileUrlParams): string {
  return `/preview/${params.chainKey}/${params.bucketId}/${params.fileKey}`;
}

/**
 * Returns the backend download URL for a file.
 * Public files resolve to the direct MSP endpoint.
 * Private files resolve to the existing API route with auth.
 */
export function resolveDownloadUrl(params: ResolveFileUrlParams): string {
  if (params.isPublic) {
    return `${params.mspBaseUrl}/download/${params.fileKey}`;
  }

  return `/api/${params.chainKey}/${params.bucketId}/files/${params.fileKey}`;
}

/**
 * Returns the raw content URL for rendering a file in img/iframe/video elements.
 * Public files use the direct MSP endpoint.
 * Private files use the existing API preview route with auth (Content-Disposition: inline).
 */
export function resolveContentUrl(params: ResolveFileUrlParams): string {
  if (params.isPublic) {
    return `${params.mspBaseUrl}/download/${params.fileKey}`;
  }

  return `/api/${params.chainKey}/${params.bucketId}/files/${params.fileKey}/preview`;
}
