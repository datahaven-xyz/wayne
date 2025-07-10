export interface NonceResponse {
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

export function createMockedMspNonceResponse(address: string, chainId: number) {
  const nonce = '8f3h2k9x1m4p';
  // Format timestamp without milliseconds to match EIP-4361 specification
  const issuedAt = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
  const _expirationTime = new Date(Date.now() + 60 * 60 * 1000).toISOString();
  const uri =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'http://localhost:3002';

  // Extract domain from URI for the first line
  const domain =
    typeof window !== 'undefined' ? window.location.host : 'localhost:3002';

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ MspAuth.ts:32 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* issuedAt = ');
  console.log(issuedAt);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  // const message = `MSP wants you to sign in with your Ethereum account:\n${address}\n\nSign in to access your account.\n\nURI: ${uri}\nVersion: 1\nChain ID: ${chainId}\nNonce: ${nonce}\nIssued At: ${issuedAt}\nExpiration Time: ${expirationTime}`;
  const message = `${domain} wants you to sign in with your Ethereum account:\n${address}\n\nSign in to access your account.\n\nURI: ${uri}\nVersion: 1\nChain ID: ${chainId}\nNonce: ${nonce}\nIssued At: ${issuedAt}`;

  console.log('* Full message to be signed:');
  console.log('---START MESSAGE---');
  console.log(message);
  console.log('---END MESSAGE---');
  console.log('* Message length:', message.length);
  console.log('* Message bytes:', Buffer.from(message, 'utf8').toString('hex'));
  console.log('* Domain:', domain);
  console.log('* URI:', uri);
  console.log('* Address:', address);
  console.log('* Chain ID:', chainId);

  return {
    message: message,
    nonce,
  };
}

export async function fetchNonce(
  address: string,
  chainId: number,
): Promise<NonceResponse> {
  return createMockedMspNonceResponse(address, chainId);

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
  // For now, simulate the MSP API verification response
  const mockResponse = {
    token: `msp_token_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`,
    address: 'mocked-address', // This would be extracted from the message
    expiresIn: 3600, // 1 hour
  };

  console.log('Mock MSP API /auth/verify response:', mockResponse);

  return mockResponse;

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
