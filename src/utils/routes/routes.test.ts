import { describe, expect, it } from 'vitest';
import { ChainKey } from '@/config/config.constants';
import { getNewChainKeyRoute } from './routes';

describe('getNewChainKeyRoute', () => {
  describe('basic chain key replacement', () => {
    it('should replace chain key in simple path', () => {
      const result = getNewChainKeyRoute(
        '/stagenet',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local');
    });

    it('should replace chain key in path with single segment', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/buckets',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/buckets');
    });

    it('should replace chain key in path with multiple segments', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/buckets/someId',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/buckets');
    });

    it('should replace chain key in deeply nested path', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/buckets/someId/someFolder/nested',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/buckets');
    });
  });

  describe('different chain keys', () => {
    it('should work with different chain key combinations', () => {
      expect(
        getNewChainKeyRoute(
          '/mainnet/settings',
          ChainKey.MAINNET,
          ChainKey.TESTNET,
        ),
      ).toBe('/testnet/settings');
      expect(
        getNewChainKeyRoute(
          '/testnet/payments',
          ChainKey.TESTNET,
          ChainKey.STAGENET,
        ),
      ).toBe('/stagenet/payments');
      expect(
        getNewChainKeyRoute('/local/buckets', ChainKey.LOCAL, ChainKey.MAINNET),
      ).toBe('/mainnet/buckets');
    });
  });

  describe('path truncation behavior', () => {
    it('should keep only first segment after chain key when path has more than 2 segments', () => {
      const testCases = [
        {
          input: '/stagenet/buckets/someId/someFolder',
          expected: '/local/buckets',
        },
        {
          input: '/stagenet/settings/user/preferences',
          expected: '/local/settings',
        },
        {
          input: '/stagenet/payments/transaction/123/details',
          expected: '/local/payments',
        },
      ];

      testCases.forEach(({ input, expected }) => {
        const result = getNewChainKeyRoute(
          input,
          ChainKey.STAGENET,
          ChainKey.LOCAL,
        );
        expect(result).toBe(expected);
      });
    });

    it('should not truncate when path has exactly 2 segments', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/buckets',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/buckets');
    });

    it('should not truncate when path has only 1 segment (just chain key)', () => {
      const result = getNewChainKeyRoute(
        '/stagenet',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local');
    });
  });

  describe('edge cases', () => {
    it('should handle empty pathname', () => {
      const result = getNewChainKeyRoute('', ChainKey.STAGENET, ChainKey.LOCAL);
      expect(result).toBe('');
    });

    it('should handle pathname with only slash', () => {
      const result = getNewChainKeyRoute(
        '/',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/');
    });

    it('should handle pathname with trailing slash', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/buckets/',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/buckets/');
    });

    it('should handle pathname with multiple consecutive slashes', () => {
      const result = getNewChainKeyRoute(
        '/stagenet//buckets',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local//buckets');
    });

    it('should handle pathname with query parameters', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/buckets?param=value',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/buckets?param=value');
    });

    it('should handle pathname with hash', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/buckets#section',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/buckets#section');
    });
  });

  describe('same chain key replacement', () => {
    it('should work when replacing with the same chain key', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/buckets',
        ChainKey.STAGENET,
        ChainKey.STAGENET,
      );
      expect(result).toBe('/stagenet/buckets');
    });
  });

  describe('complex path structures', () => {
    it('should handle paths with special characters', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/buckets/my-bucket_123',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/buckets');
    });

    it('should handle paths with numbers', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/buckets/123',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/buckets');
    });

    it('should handle paths with mixed case', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/Buckets/SomeId',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/Buckets');
    });
  });

  describe('real-world scenarios', () => {
    it('should handle bucket detail page navigation', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/buckets/bucket-123/files',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/buckets');
    });

    it('should handle settings page navigation', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/settings',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/settings');
    });

    it('should handle payments page navigation', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/payments',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/payments');
    });

    it('should handle storage page navigation', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/storage',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/storage');
    });

    it('should handle trash page navigation', () => {
      const result = getNewChainKeyRoute(
        '/stagenet/trash',
        ChainKey.STAGENET,
        ChainKey.LOCAL,
      );
      expect(result).toBe('/local/trash');
    });
  });
});
