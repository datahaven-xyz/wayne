import { describe, expect, it } from 'vitest';
import { extractNonceAndIssuedAtFromMessage } from './siwx.utils';

describe('extractNonceAndIssuedAtFromMessage', () => {
  it('extracts nonce and issuedAt from SIWX message', () => {
    const message =
      'https://localhost wants you to sign in with your Ethereum account:\n' +
      '0xef46c7649270c912704fb09b75097f6e32208b85\n\n' +
      'I authenticate to this MSP Backend with my address\n\n' +
      'URI: https://localhost/auth/nonce\n' +
      'Version: 1\n' +
      'Chain ID: 1288\n' +
      'Nonce: GrqYVjy2xxZFnxnO\n' +
      'Issued At: 2025-11-06T10:46:04.931242293+00:00';

    const { nonce, issuedAt } = extractNonceAndIssuedAtFromMessage(message);

    expect(nonce).toBe('GrqYVjy2xxZFnxnO');
    expect(issuedAt).toBe('2025-11-06T10:46:04.931Z');
  });
});
