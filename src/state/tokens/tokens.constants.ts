import { ChainKey } from '@/config/config.constants';

export const AUTH_TOKEN_BASE_KEY = '@wayne/token';
export const AUTH_TOKEN_LOCAL_KEY = `${AUTH_TOKEN_BASE_KEY}-${ChainKey.LOCAL}`;
export const AUTH_TOKEN_STAGENET_KEY = `${AUTH_TOKEN_BASE_KEY}-${ChainKey.STAGENET}`;
export const AUTH_TOKEN_TESTNET_KEY = `${AUTH_TOKEN_BASE_KEY}-${ChainKey.TESTNET}`;

// MSP Auth tokens expire in 5 hours (5 * 60 * 60 * 1000 = 18,000,000ms)
export const TOKEN_EXPIRY_TIME = 5 * 60 * 60 * 1000;
