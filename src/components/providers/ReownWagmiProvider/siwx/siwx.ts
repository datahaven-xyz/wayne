import {
  LocalStorage,
  type SIWXConfig,
  type SIWXMessage,
  type SIWXSession,
} from '@reown/appkit-siwx';
import type { Session } from '@storagehub-sdk/msp-client';
import {
  extractNonceAndIssuedAtFromMessage,
  getHost,
  getOrigin,
  hasValidMspToken,
  persistMspToken,
  shouldVerify,
} from './siwx.utils';

const storage = new LocalStorage({ key: '@wayne/siwx-sessions' });

export function createMspSIWXConfig(): SIWXConfig {
  return {
    async createMessage(input: SIWXMessage.Input): Promise<SIWXMessage> {
      const domain = getHost();
      const uri = getOrigin();
      const message = await getMessageFromMsp(input);
      const { nonce, issuedAt } = extractNonceAndIssuedAtFromMessage(message);

      return {
        ...input,
        version: '1',
        domain,
        uri,
        nonce,
        issuedAt,
        toString() {
          return message;
        },
      };
    },

    // Exchange once and store token + session
    async addSession(session) {
      const should = shouldVerify(session);

      if (!should) {
        throw new Error('No applicable SIWX verifiers');
      }

      const token = await exchangeForToken(session);
      if (!token) {
        throw new Error('Failed to exchange SIWX session for token');
      }

      await persistMspToken(session, token);
      await storage.add(session);
    },

    async revokeSession(chainId, address) {
      await storage.delete(chainId, address);
    },

    async setSessions(sessions: SIWXSession[]) {
      if (sessions.length === 0) {
        await storage.set([]);
        return;
      }

      const checks = await Promise.all(
        sessions.map(
          async (s) => shouldVerify(s) && (await hasValidMspToken(s)),
        ),
      );

      if (!checks.every(Boolean)) {
        throw new Error('One or more SIWX sessions are invalid');
      }

      await storage.set(sessions);
    },

    async getSessions(chainId, address) {
      const valid: SIWXSession[] = [];
      const sessions = await storage.get(chainId, address);

      for (const s of sessions) {
        if (!shouldVerify(s)) {
          continue;
        }
        if (await hasValidMspToken(s)) {
          valid.push(s);
        }
      }

      return valid;
    },

    getRequired: () => true,
    signOutOnDisconnect: true,
  } satisfies SIWXConfig;
}

async function getMessageFromMsp({
  accountAddress,
  chainId,
}: SIWXMessage.Input): Promise<string> {
  const numericChainId = Number(String(chainId).split(':')[1] ?? chainId);
  const body = JSON.stringify({
    address: accountAddress,
    chainId: numericChainId,
  });
  const response = await fetch(
    'https://deo-dh-backend.testnet.datahaven-infra.network/auth/nonce',
    {
      method: 'POST',
      body,
      headers: { 'Content-Type': 'application/json' },
    },
  );

  if (!response.ok) {
    throw new Error(`MSP nonce request failed: ${response.status}`);
  }

  const data: { message: string } = await response.json();

  return data.message;
}

async function exchangeForToken({
  message,
  signature,
}: SIWXSession): Promise<string | undefined> {
  const body = JSON.stringify({ message, signature });
  const response = await fetch(
    'https://deo-dh-backend.testnet.datahaven-infra.network/auth/verify',
    {
      method: 'POST',
      body,
      headers: { 'Content-Type': 'application/json' },
    },
  );

  if (!response.ok) {
    return undefined;
  }

  const data: Session = await response.json();
  return data.token;
}
