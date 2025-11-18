import { describe, expect, it } from 'vitest';
import { decodeJwt } from './jwt';

const mockedToken =
  'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJhZGRyZXNzIjoiMHhGMUI0OTcxMzEyMmM1OTM3YTlBRTBmZTlERjgwOUQ1QkJCOUM1OTVDIiwiZXhwIjoxNzU5NDMwODE2LCJpYXQiOjE3NTk0MTI4MTZ9.NHkiH9sA5hkXTZv28OJhdwwCP6p_qxmFELdTj5sT9ZE';

const mockedToken2 =
  'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJhZGRyZXNzIjoiMHhmMWI0OTcxMzEyMmM1OTM3YTlhZTBmZTlkZjgwOWQ1YmJiOWM1OTVjIiwiZXhwIjoxNzYzNDcxMTEwLCJpYXQiOjE3NjM0NTMxMTB9.dhqL1HDvV9vXy2o9VltsRe56dsIeIZg3yzG3nz6Q-NA';

describe('jwt', () => {
  it('should decode the token', () => {
    const decoded = decodeJwt(mockedToken);

    expect(decoded).toBeDefined();
    expect(decoded).toMatchSnapshot();
  });
  it('should decode the token 2', () => {
    const decoded = decodeJwt(mockedToken2);

    expect(decoded).toBeDefined();
    expect(decoded).toMatchSnapshot();
  });
});
