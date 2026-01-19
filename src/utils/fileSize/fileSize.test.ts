import { describe, expect, it } from 'vitest';
// Make sure this path is correct
import { formatFileSize } from '@/utils/fileSize/fileSize';

describe('formatFileSize (SI / Base 1000)', () => {
  it('formats zero bytes using long unit', () => {
    expect(formatFileSize(0, 'en')).toBe('0 bytes');
  });

  it('formats bytes in English (examples)', () => {
    expect(formatFileSize(512, 'en')).toBe('512 byte');
    expect(formatFileSize(1284, 'en')).toBe('1.3 kB');
    expect(formatFileSize(1450000, 'en')).toBe('1.5 MB');
    expect(formatFileSize(2747086, 'en')).toBe('2.7 MB');
  });

  it('respects locale-specific decimal separators and unit abbreviations', () => {
    expect(formatFileSize(1450000, 'de')).toBe('1,5 MB');
    expect(formatFileSize(3894729452, 'fr')).toBe('3,9 Go');

    // --- FIX 1: This was a typo ('.B' -> '.toBe') ---
    expect(formatFileSize(3894729452, 'en')).toBe('3.9 GB');
  });

  it('handles boundaries around unit thresholds (SI)', () => {
    expect(formatFileSize(999, 'en')).toBe('999 byte');

    // --- FIX 2: Intl.NumberFormat correctly omits '.0' for whole numbers ---
    // Exactly 1 kB
    expect(formatFileSize(1000, 'en')).toBe('1 kB');

    // Exactly 1 MB (1,000,000 bytes) - this test confirms the '1 kB' behavior
    expect(formatFileSize(1000 ** 2, 'en')).toBe('1 MB');

    // A value that was 1 MiB (1024**2), now shown in MB
    // 1,048,576 / 1000^2 = 1.048... -> 1.0 MB
    expect(formatFileSize(1024 ** 2, 'en')).toBe('1 MB');

    // A value that was just under 1 MiB
    // 1,048,575 / 1000^2 = 1.048... -> 1.0 MB
    expect(formatFileSize(1024 ** 2 - 1, 'en')).toBe('1 MB');

    expect(formatFileSize(258378)).toBe('258.4 kB');
  });
});
