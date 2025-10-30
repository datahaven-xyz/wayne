import { describe, expect, it } from 'vitest';
import { isPreviewMimeType } from './mimeType';

describe('isPreviewMimeType', () => {
  it('returns true for supported image types', () => {
    expect(isPreviewMimeType('image/png')).toBe(true);
    expect(isPreviewMimeType('image/jpeg')).toBe(true);
    expect(isPreviewMimeType('image/gif')).toBe(true);
    expect(isPreviewMimeType('image/webp')).toBe(true);
  });

  it('returns true for pdf and text', () => {
    expect(isPreviewMimeType('application/pdf')).toBe(true);
    expect(isPreviewMimeType('text/plain')).toBe(true);
    expect(isPreviewMimeType('application/json')).toBe(true);
  });

  it('returns false for unsupported types', () => {
    expect(isPreviewMimeType('application/zip')).toBe(false);
    expect(isPreviewMimeType('text/html')).toBe(false);
    expect(isPreviewMimeType('image/svg+xml')).toBe(false);
  });
});
