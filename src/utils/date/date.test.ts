import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { formatDate } from './date';

describe('Date Utils', () => {
  beforeAll(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2024-03-15T12:00:00Z'));
  });
  afterAll(() => vi.useRealTimers());

  describe('formatDate', () => {
    it('should format a Date object with default options', () => {
      const date = new Date('2024-03-15T12:00:00Z');
      const result = formatDate(date);
      expect(result).toBe('15 March 2024 at 13:00');
    });

    it('should format a Unix timestamp (seconds) correctly', () => {
      const timestamp = 1710499200; // 2024-03-15T12:00:00Z
      const result = formatDate(timestamp);
      expect(result).toBe('15 March 2024 at 11:40');
    });

    it('should format a Unix timestamp (milliseconds) correctly', () => {
      const timestamp = 1710499200000; // 2024-03-15T12:00:00Z
      const result = formatDate(timestamp);
      expect(result).toBe('15 March 2024 at 11:40');
    });

    it('should format date with custom options', () => {
      const date = new Date('2024-03-15T12:00:00Z');
      const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'UTC',
      };
      const result = formatDate(date, options);
      expect(result).toBe('15 Mar 2024, 12:00 pm');
    });

    it('should format date with custom locale', () => {
      const date = new Date('2024-03-15T12:00:00Z');
      const result = formatDate(date, undefined, 'de-DE');
      expect(result).toBe('15. März 2024 um 13:00');
    });

    it('should handle invalid date input gracefully', () => {
      const invalidDate = new Date('invalid');
      const result = formatDate(invalidDate);
      expect(result).toBe('Invalid Date');
    });

    it('should handle different timezone inputs correctly', () => {
      const date = new Date('2024-03-15T12:00:00Z');
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'America/New_York',
      };
      const result = formatDate(date, options);
      // The exact output will depend on the timezone, but it should match the default format pattern
      expect(result).toMatch(/^\d{2}\/\d{2}\/\d{4}$/);
    });
  });
});
