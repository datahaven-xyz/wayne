import {
  LocalStorage,
  type SIWXConfig,
  type SIWXMessage,
  type SIWXSession,
} from '@reown/appkit-siwx';
import type { Session } from '@storagehub-sdk/msp-client';
import {
  extractNonceAndIssuedAtFromMessage,
  getConfigByCaipId,
  getHost,
  getOrigin,
  hasValidToken,
  persistToken,
  removeToken,
  shouldVerify,
} from './siwx.utils';

const storage = new LocalStorage({ key: '@wayne/siwx-sessions' });

export function createMspSIWXConfig(): SIWXConfig {
  return {
    async createMessage(input: SIWXMessage.Input): Promise<SIWXMessage> {
      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ siwx.ts:24 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* input = ');
      console.log(input);
      console.log(
        '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
      );
      const domain = getHost();
      const uri = getOrigin();
      const { name: networkName, id } = getConfigByCaipId(input.chainId);

      if (input.accountAddress === '') {
        return {
          ...input,
          version: '1',
          domain,
          uri,
          nonce: Math.random().toString(36).substring(2, 15),
          issuedAt: new Date().toISOString(),
          toString() {
            return [
              `${domain} wants you to sign in with your ${networkName} account:`,
              `URI: ${uri}`,
              'Version: 1',
              `Chain ID: ${id}`,
            ]
              .filter((line) => typeof line === 'string')
              .join('\n')
              .trim();
          },
        };
      }

      const message = await getMessageFromMsp(input);

      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ siwx.ts:60 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* message = ');
      console.log(message);
      console.log(
        '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
      );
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

      await persistToken(session, token);
      await storage.add(session);
    },

    async revokeSession(chainId, address) {
      await storage.delete(chainId, address);
      await removeToken(chainId);
    },

    async setSessions(sessions: SIWXSession[]) {
      if (sessions.length === 0) {
        await storage.set([]);
        return;
      }

      const validationResults = await Promise.all(
        sessions.map(async (s) => shouldVerify(s) && (await hasValidToken(s))),
      );

      if (!validationResults.every((isValid) => isValid)) {
        throw new Error('One or more SIWX sessions are invalid');
      }

      await storage.set(sessions);
    },

    async getSessions(chainId, address) {
      const sessions = await storage.get(chainId, address);

      const validationResults = await Promise.all(
        sessions.map(async (session) => ({
          session,
          isValid: shouldVerify(session) && (await hasValidToken(session)),
        })),
      );

      return validationResults
        .filter(({ isValid }) => isValid)
        .map(({ session }) => session);
    },

    getRequired: () => true,
    signOutOnDisconnect: true,
  } satisfies SIWXConfig;
}

async function getMessageFromMsp({
  accountAddress,
  chainId,
}: SIWXMessage.Input): Promise<string> {
  const { id, mspUrl } = getConfigByCaipId(chainId);
  const body = JSON.stringify({
    address: accountAddress,
    chainId: id,
  });
  const response = await fetch(`${mspUrl}/auth/nonce`, {
    method: 'POST',
    body,
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`MSP nonce request failed: ${response.status}`);
  }

  const data: { message: string } = await response.json();

  return data.message;
}

async function exchangeForToken({
  message,
  signature,
  data: { chainId },
}: SIWXSession): Promise<string | undefined> {
  const { mspUrl } = getConfigByCaipId(chainId);
  const body = JSON.stringify({ message, signature });
  const response = await fetch(`${mspUrl}/auth/verify`, {
    method: 'POST',
    body,
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    return undefined;
  }

  const data: Session = await response.json();

  return data.token;
}
