import { type SIWXSession, SIWXVerifier } from '@reown/appkit-siwx';
import type { Session } from '@storagehub-sdk/msp-client';

export class SiwxMspVerifier extends SIWXVerifier {
  public readonly chainNamespace = 'eip155';

  public async verify(session: SIWXSession): Promise<boolean> {
    return verify(session);
  }
}

// TODO: Use MSP client instead when MSP API is available
async function verify({ message, signature }: SIWXSession): Promise<boolean> {
  const body = JSON.stringify({ message, signature });
  const response = await fetch(
    'https://deo-dh-backend.testnet.datahaven-infra.network/auth/verify',
    {
      method: 'POST',
      body,
      headers: {
        'Content-Type': 'application/json',
      },
    },
  );

  if (!response.ok) {
    return false;
  }

  const data: Session = await response.json();

  return !!data.token;
}
