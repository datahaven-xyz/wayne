import { describe, expect, it } from 'vitest';
import { getContentSecurityPolicy, headers } from './index';

describe('security headers test', () => {
  it('CSP should match snapshot', () => {
    expect(getContentSecurityPolicy('_TEST_NONCE_')).toMatchSnapshot();
  });

  it('General headers should match snapshot', () => {
    expect(headers).toMatchSnapshot();
  });
});
