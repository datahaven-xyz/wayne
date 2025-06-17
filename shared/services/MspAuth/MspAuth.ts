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
