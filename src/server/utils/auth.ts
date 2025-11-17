'use server';

import type { ChainKey } from '@/config/config.constants';
import { auth } from '@/server/auth';
import { isTokenExpired } from '@/state/mspAuth/mspAuth.atoms';
import { mspAuthCookieKey } from '@/state/mspAuth/mspAuth.constants';
import type { MspAuth } from '@/state/mspAuth/mspAuth.interfaces';
import { getCookie } from '@/utils/cookie';

export async function getMspAuthToken(chainKey: ChainKey): Promise<{
  token: string | undefined;
  user: { address: string | undefined };
}> {
  const [session, rawMspAuth] = await Promise.all([
    auth(),
    getCookie(mspAuthCookieKey),
  ]);

  const address = session?.address;

  if (!rawMspAuth || !address) {
    return { token: undefined, user: { address: undefined } };
  }

  try {
    const parsed = JSON.parse(rawMspAuth) as MspAuth;
    const chainAuthToken = parsed[chainKey];
    const addressAuthToken = chainAuthToken?.[address];

    if (!addressAuthToken || isTokenExpired(addressAuthToken)) {
      return { token: undefined, user: { address: undefined } };
    }

    return { token: addressAuthToken?.token, user: { address: address } };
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
