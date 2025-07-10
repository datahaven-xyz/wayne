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

export async function fetchNonce(
  _address: string,
  _chainId: number,
): Promise<NonceResponse> {
  // TODO: remove this mock when MSP API is ready
  // For now, return a simple nonce that will be used in the Reown SIWE message
  const nonce = Math.random().toString(36).substring(2, 15);

  // Return a simple message format for the nonce
  return {
    message: nonce, // Just return the nonce as the message
    nonce,
  };

  // TODO: Uncomment when MSP API is ready
  /*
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
  */
}

export async function verifySignature(
  _message: string,
  _signature: string,
): Promise<VerifyResponse> {
  // TODO: remove this mock when MSP API is ready
  // For now, return a mock successful verification
  // In a real implementation, this would verify the signature with the MSP API
  return {
    token: `msp_token_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`,
    address: 'mocked-address', // This would be extracted from the message
    expiresIn: 3600, // 1 hour
  };

  // TODO: Uncomment when MSP API is ready
  /*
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
  */
}

// Mock MSP API endpoints for development
export async function getMspInfo(): Promise<any> {
  // TODO: remove this mock when MSP API is ready
  return {
    client: 'storagehub-node v1.0.0',
    api: 'StorageHub MSP v0.1.0',
    id: '4c310f61f81475048e8ce5eadf4ee718c42ba285579bb37ac6da55a92c638f42',
    multiaddresses: [
      '/ip4/192.168.0.10/tcp/30333/p2p/12D3KooWJAgnKUrQkGsKxRxojxcFRhtH6ovWfJTPJjAkhmAz2yC8',
      '/ip6/::1/tcp/30333/p2p/12D3KooWJAgnKUrQkGsKxRxojxcFRhtH6ovWfJTPJjAkhmAz2yC8',
      '/ip4/127.0.0.1/tcp/30333/p2p/12D3KooWJAgnKUrQkGsKxRxojxcFRhtH6ovWfJTPJjAkhmAz2yC8',
    ],
    owner_account: '0xf24FF3a9CF04c71Dbc94D0b566f7A27B94566cac',
    payment_account: '0xf24FF3a9CF04c71Dbc94D0b566f7A27B94566cac',
    status: 'active',
    active_since: 123,
    uptime: '2 days, 1 hour',
  };
}

export async function getMspStats(): Promise<any> {
  // TODO: remove this mock when MSP API is ready
  return {
    total_capacity: 1073741824,
    available_capacity: 1000000000,
    last_capacity_change: 123,
    amount_of_value_props: 42,
    amount_of_bucket: 1024,
  };
}

export async function getMspValueProps(): Promise<any> {
  // TODO: remove this mock when MSP API is ready
  return [
    {
      price_per_giga_unit_of_data_per_block: 0.5,
      commitment: '',
      bucket_data_limit: 1048576,
      available: true,
    },
    {
      price_per_giga_unit_of_data_per_block: 0.3,
      commitment: '',
      bucket_data_limit: 2097152,
      available: true,
    },
  ];
}
