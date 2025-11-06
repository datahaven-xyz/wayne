import { type SIWXMessage, SIWXMessenger } from '@reown/appkit-siwx';
import { env } from '@/env.mjs';

export class SiwxMspMessenger extends SIWXMessenger {
  protected readonly version = '1';

  constructor() {
    super({
      domain: getHost(),
      uri: getOrigin(),
      getNonce: async (params: SIWXMessage.Input): Promise<string> =>
        getMessageFromMsp(params),
    });
  }

  protected override stringify(params: SIWXMessage.Data): string {
    return params.nonce;
  }
}

function getOrigin(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return env.NEXT_PUBLIC_REOWN_PROJECT_URL;
}

function getHost(): string {
  if (typeof window !== 'undefined' && window.location?.host) {
    return window.location.host;
  }
  try {
    return new URL(env.NEXT_PUBLIC_REOWN_PROJECT_URL).host;
  } catch {
    return 'localhost';
  }
}

// TODO: Use MSP client instead when MSP API is available
async function getMessageFromMsp({
  accountAddress,
  chainId,
}: SIWXMessage.Input): Promise<string> {
  const body = JSON.stringify({
    address: accountAddress,
    chainId: Number(chainId.split(':')[1]),
  });

  const response = await fetch(
    'https://deo-dh-backend.testnet.datahaven-infra.network/auth/nonce',
    {
      method: 'POST',
      body,
      headers: {
        'Content-Type': 'application/json',
      },
    },
  );

  if (!response.ok) {
    throw new Error(`MSP nonce request failed: ${response.status}`);
  }

  const data: { message: string } = await response.json();

  return data.message;
}
