import { PREVIEW_MIME_TYPES } from '@/config/mimeTypes';

export function isPreviewMimeType(mimeType: string) {
  return PREVIEW_MIME_TYPES.includes(mimeType);
}
