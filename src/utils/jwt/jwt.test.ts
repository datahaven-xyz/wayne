import { describe, expect, it } from 'vitest';
import { decodeJwt } from './jwt';

const mockedToken =
  'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJhZGRyZXNzIjoiMHhGMUI0OTcxMzEyMmM1OTM3YTlBRTBmZTlERjgwOUQ1QkJCOUM1OTVDIiwiZXhwIjoxNzU5NDMwODE2LCJpYXQiOjE3NTk0MTI4MTZ9.NHkiH9sA5hkXTZv28OJhdwwCP6p_qxmFELdTj5sT9ZE';

describe('jwt', () => {
  it('should decode the token', () => {
    const decoded = decodeJwt(mockedToken);

    expect(decoded).toBeDefined();
    expect(decoded).toMatchSnapshot();
  });
});
