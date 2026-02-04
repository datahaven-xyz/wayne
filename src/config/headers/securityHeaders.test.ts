import { describe, expect, it } from 'vitest';
import { getContentSecurityPolicy } from './csp';
import { headers } from './headers';

describe('security headers test', () => {
  it('CSP should match snapshot', () => {
    expect(getContentSecurityPolicy('_TEST_NONCE_')).toMatchSnapshot();
  });

  it('General headers should match snapshot', () => {
    expect(headers).toMatchSnapshot();
  });
});
