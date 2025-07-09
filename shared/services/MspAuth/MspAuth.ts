import { env } from '@/env';

interface NonceResponse {
  message: string;
  nonce: string;
}

interface VerifyResponse {
  token: string;
  address: string;
  expiresIn: number;
}

export class MspAuthError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = 'MspAuthError';
  }
}

export async function getNonce(
  address: string,
  chainId: number,
): Promise<NonceResponse> {
  // TODO: remove this mock
  return {
    message:
      'MSP wants you to sign in with your Ethereum account:\0xF1B49713122c5937a9AE0fe9DF809D5BBB9C595C\n\nSign in to access your account.\n\nURI: https://example.com\nVersion: 1\nChain ID: 1289\nNonce: 8f3h2k9x1m4p\nIssued At: 2025-06-10T14:30:00.000Z\nExpiration Time: 2025-06-10T15:30:00.000Z',
    nonce: '8f3h2k9x1m4p',
  };

  const response = await fetch(`${env.NEXT_PUBLIC_MSP_AUTH_URL}/auth/nonce`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ address, chainId }),
  });

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ message: 'Unknown error' }));
    throw new MspAuthError(
      error.message || 'Failed to get nonce',
      error.code || 'UNKNOWN_ERROR',
      response.status,
    );
  }

  return response.json();
}

export async function verify(
  message: string,
  signature: string,
): Promise<VerifyResponse> {
  // TODO: remove this mock
  return {
    token: '0xF1B49713122c5937a9AE0fe9DF809D5BBB9C595C',
    address: 'mocked-address',
    expiresIn: 10000,
  };
  const response = await fetch(`${env.NEXT_PUBLIC_MSP_AUTH_URL}/auth/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message, signature }),
  });

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ message: 'Unknown error' }));
    throw new MspAuthError(
      error.message || 'Verification failed',
      error.code || 'UNKNOWN_ERROR',
      response.status,
    );
  }

  return response.json();
}
