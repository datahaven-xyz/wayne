import type { SIWXMessage, SIWXSession } from '@reown/appkit-siwx';
import { CHAIN_CONFIGS } from '@/config/chains.config';
import { env } from '@/env.mjs';
import { MSP_AUTH_KEY } from '@/state/mspAuth/mspAuth.constants';
import type { MspAuth } from '@/state/mspAuth/mspAuth.interfaces';
import { createCookieStorage } from '@/utils/cookieStorage';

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
): string | undefined {
  const numericChainId = Number(String(chainId).split(':')[1] ?? chainId);
  const entry = Array.from(CHAIN_CONFIGS.entries()).find(
    ([, cfg]) => cfg.id === numericChainId,
  );
  return entry?.[0];
}

export async function persistMspToken(
  session: SIWXSession,
  token: string,
): Promise<void> {
  const chainKey = getChainKeyByCaipId(session.data.chainId);
  if (!chainKey) {
    return;
  }
  const address = session.data.accountAddress.toLowerCase();
  const cookie = createCookieStorage<MspAuth>(24 * 60 * 60 * 1000);
  const current = (await cookie.getItem(MSP_AUTH_KEY, {} as MspAuth)) ?? {};
  const next: MspAuth = current;
  const chainKeyTyped = chainKey as keyof MspAuth;
  const byAddress = { ...(next[chainKeyTyped] ?? {}) };
  byAddress[address] = createMspAuthToken(token);
  next[chainKeyTyped] = byAddress;
  await cookie.setItem(MSP_AUTH_KEY, next);
}

export async function hasValidMspToken(session: SIWXSession): Promise<boolean> {
  const chainKey = getChainKeyByCaipId(session.data.chainId);
  if (!chainKey) {
    return false;
  }
  const address = session.data.accountAddress.toLowerCase();
  const cookie = createCookieStorage<MspAuth>(24 * 60 * 60 * 1000);
  const current = (await cookie.getItem(MSP_AUTH_KEY, {} as MspAuth)) ?? {};
  const chainKeyTyped = chainKey as keyof MspAuth;
  const tokenObj = current[chainKeyTyped]?.[address];
  if (!tokenObj) {
    return false;
  }
  return (
    typeof tokenObj.expiresAt === 'number' && tokenObj.expiresAt > Date.now()
  );
}
