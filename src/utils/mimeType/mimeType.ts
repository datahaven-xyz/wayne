import { PREVIEW_MIME_TYPES } from '@/config/mimeTypes';

export function isPreviewMimeType(mimeType: string) {
  return PREVIEW_MIME_TYPES.includes(mimeType);
}

const PreviewCategory = {
  IMAGE: 'image',
  PDF: 'pdf',
  VIDEO: 'video',
  UNSUPPORTED: 'unsupported',
} as const;

type PreviewCategory = (typeof PreviewCategory)[keyof typeof PreviewCategory];

export function getPreviewCategory(mimeType: string | false): PreviewCategory {
  if (!mimeType || !isPreviewMimeType(mimeType)) {
    return PreviewCategory.UNSUPPORTED;
  }

  if (mimeType.startsWith('image/')) {
    return PreviewCategory.IMAGE;
  }

  if (mimeType === 'application/pdf') {
    return PreviewCategory.PDF;
  }

  if (mimeType.startsWith('video/') || mimeType === 'application/mp4') {
    return PreviewCategory.VIDEO;
  }

  return PreviewCategory.UNSUPPORTED;
}
