import type { SIWXMessage, SIWXSession } from '@reown/appkit-siwx';
import { getDefaultStore } from 'jotai';
import { getConfigById } from '@/config/chains.config';
import type { ChainConfig } from '@/config/config.interfaces';
import { env } from '@/env.mjs';
import {
  addTokenAtom,
  isTokenValid,
  tokenAtomsByChainKey,
} from '@/state/tokens';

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

export async function persistToken(
  session: SIWXSession,
  token: string,
): Promise<void> {
  const config = getConfigByCaipId(session.data.chainId);

  if (!config) {
    return;
  }

  return defaultStore.set(addTokenAtom, { chainKey: config.key, token });
}

export async function persistTokenForChain(
  chainConfig: ChainConfig,
  token: string,
): Promise<void> {
  return defaultStore.set(addTokenAtom, { chainKey: chainConfig.key, token });
}

export async function removeToken(
  chainId: SIWXMessage['chainId'],
): Promise<void> {
  const config = getConfigByCaipId(chainId);

  if (!config) {
    return;
  }
  return defaultStore.set(addTokenAtom, {
    chainKey: config.key,
    token: '',
  });
}

export async function hasValidToken(session: SIWXSession): Promise<boolean> {
  const config = getConfigByCaipId(session.data.chainId);

  if (!config) {
    return false;
  }

  const token = await defaultStore.get(tokenAtomsByChainKey[config.key]);

  return isTokenValid(token, session.data.accountAddress).isValid;
}

export function getConfigByCaipId(
  chainId: SIWXMessage['chainId'],
): ChainConfig {
  const numericChainId = Number(String(chainId).split(':')[1] ?? chainId);

  return getConfigById(numericChainId);
}
