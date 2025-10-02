'use server';

import type { ChainKey } from '@/config/config.constants';
import { auth } from '@/server/auth';
import { isTokenExpired } from '@/state/mspAuth/mspAuth.atoms';
import { mspAuthCookieKey } from '@/state/mspAuth/mspAuth.constants';
import type { MspAuth } from '@/state/mspAuth/mspAuth.interfaces';
import { getCookie } from '@/utils/cookie';

async function getMspAuth(): Promise<MspAuth> {
  const rawMspAuth = await getCookie(mspAuthCookieKey);
  if (!rawMspAuth) {
    return {};
  }

  try {
    return JSON.parse(rawMspAuth) as MspAuth;
  } catch {
    return {};
  }
}

export async function checkAuthentication(
  chainKey: ChainKey,
): Promise<boolean> {
  try {
    const session = await auth();
    const rawMspAuth = await getMspAuth();
    const chainToken = rawMspAuth[chainKey];

    if (!chainToken) {
      return false;
    }

    if (isTokenExpired(chainToken)) {
      return false;
    }

    return Boolean(session?.address) && Boolean(chainToken.token);
  } catch (error) {
    console.error(error);
    return false;
  }
}
