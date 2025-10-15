import { describe, expect, it } from 'vitest';
import { formatFileSize } from '@/utils/fileSize/fileSize';

describe('formatFileSize', () => {
  it('formats zero bytes using long unit', () => {
    expect(formatFileSize(0, 'en')).toBe('0 bytes');
  });

  it('formats bytes in English (examples)', () => {
    expect(formatFileSize(512, 'en')).toBe('512 byte');
    expect(formatFileSize(1284, 'en')).toBe('1.3 kB');
    expect(formatFileSize(1450000, 'en')).toBe('1.4 MB');
  });

  it('respects locale-specific decimal separators and unit abbreviations', () => {
    expect(formatFileSize(1450000, 'de')).toBe('1,4 MB');
    expect(formatFileSize(3894729452, 'fr')).toBe('3,6 Go');
    expect(formatFileSize(3894729452, 'en')).toBe('3.6 GB');
  });

  it('handles boundaries around unit thresholds', () => {
    // Just below 1 kB remains in bytes
    expect(formatFileSize(1023, 'en')).toBe('1,023 byte');

    // Exactly 1 MB
    expect(formatFileSize(1024 ** 2, 'en')).toBe('1 MB');

    // Just below 1 MB rounds up to 1024 kB due to one-decimal rounding
    expect(formatFileSize(1024 ** 2 - 1, 'en')).toBe('1,024 kB');
  });
});
