import type { SIWXMessage, SIWXSession } from '@reown/appkit-siwx';
import { getDefaultStore } from 'jotai';
import { CHAIN_CONFIGS } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { env } from '@/env.mjs';
import { getToken, setTokenAtom, tokensAtom } from '@/state/tokens';

const defaultStore = getDefaultStore();

export function shouldVerify(session: SIWXSession): boolean {
  return String(session.data.chainId).startsWith('eip155:');
}

export function getOrigin(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return env.NEXT_PUBLIC_REOWN_PROJECT_URL;
}

export function getHost(): string {
  if (typeof window !== 'undefined' && window.location?.host) {
    return window.location.host;
  }
  try {
    return new URL(env.NEXT_PUBLIC_REOWN_PROJECT_URL).host;
  } catch {
    return 'localhost';
  }
}

export function extractNonceAndIssuedAtFromMessage(message: string): {
  nonce: string;
  issuedAt: string;
} {
  const nonceMatch = message.match(/^Nonce:\s*(.+)$/m)?.[1] ?? '';
  const issuedAt = message.match(/^Issued At:\s*(.+)$/m)?.[1] ?? '';

  return {
    nonce: nonceMatch.trim(),
    issuedAt: new Date(issuedAt.trim()).toISOString(),
  };
}

function getChainKeyByCaipId(
  chainId: SIWXMessage['chainId'],
): ChainKey | undefined {
  const numericChainId = Number(String(chainId).split(':')[1] ?? chainId);
  const entry = Array.from(CHAIN_CONFIGS.entries()).find(
    ([, cfg]) => cfg.id === numericChainId,
  );
  return entry?.[0];
}

export async function persistToken(
  session: SIWXSession,
  token: string,
): Promise<void> {
  const chainKey = getChainKeyByCaipId(session.data.chainId);

  if (!chainKey) {
    return;
  }

  const address = session.data.accountAddress;

  defaultStore.set(setTokenAtom, { chainKey, address, token });
}

export async function hasValidToken(session: SIWXSession): Promise<boolean> {
  const chainKey = getChainKeyByCaipId(session.data.chainId);

  if (!chainKey) {
    return false;
  }

  const tokens = defaultStore.get(tokensAtom);
  const token = getToken(tokens, chainKey, session.data.accountAddress);

  return !!token;
}
