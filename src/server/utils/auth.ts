'use server';

import type { ChainKey } from '@/config/config.constants';
import { auth } from '@/server/auth';
import { isTokenExpired } from '@/state/mspAuth/mspAuth.atoms';
import { mspAuthCookieKey } from '@/state/mspAuth/mspAuth.constants';
import type { MspAuth } from '@/state/mspAuth/mspAuth.interfaces';
import { getCookie } from '@/utils/cookie';

export async function getMspAuthToken(
  chainKey: ChainKey,
): Promise<string | undefined> {
  const rawMspAuth = await getCookie(mspAuthCookieKey);
  if (!rawMspAuth) {
    return undefined;
  }

  try {
    const parsed = JSON.parse(rawMspAuth) as MspAuth;
    const chainAuthToken = parsed[chainKey];

    if (!chainAuthToken || isTokenExpired(chainAuthToken)) {
      return undefined;
    }

    return chainAuthToken.token;
  } catch {
    return undefined;
  }
}

export async function checkAuthentication(
  chainKey: ChainKey,
): Promise<boolean> {
  try {
    const session = await auth();
    const token = await getMspAuthToken(chainKey);

    if (!token) {
      return false;
    }

    return Boolean(session?.address) && Boolean(token);
  } catch (error) {
    console.error(error);
    return false;
  }
}
