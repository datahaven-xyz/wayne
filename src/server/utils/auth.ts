'use server';

import type { ChainKey } from '@/config/config.constants';
import { auth } from '@/server/auth';
import { getTokenKey, isTokenValid } from '@/state/tokens';
import { getCookie } from '@/utils/cookie';

export async function getMspAuthToken(chainKey: ChainKey): Promise<{
  token: string | undefined;
  user: { address: string | undefined };
}> {
  // TODO: Check if we need NextAuth session here and if we need NextAuth at all
  const [session, token] = await Promise.all([
    auth(),
    getCookie(getTokenKey(chainKey)),
  ]);

  const address = session?.address;

  if (!token || !address) {
    return { token: undefined, user: { address: undefined } };
  }

  try {
    if (!isTokenValid(token, address)) {
      return { token: undefined, user: { address: undefined } };
    }

    return { token, user: { address } };
  } catch {
    return { token: undefined, user: { address: undefined } };
  }
}

export async function checkAuthentication(
  chainKey: ChainKey,
): Promise<boolean> {
  try {
    const { token } = await getMspAuthToken(chainKey);

    return Boolean(token);
  } catch (error) {
    console.error(error);
    return false;
  }
}
