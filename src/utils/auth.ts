'use server';

import type { ChainKey } from '@/config/config.constants';
import { auth } from '@/server/auth';
import { mspAuthCookieKey } from '@/state/mspAuth/mspAuth.constants';
import type { MspAuth } from '@/state/mspAuth/mspAuth.interfaces';
import { getCookie } from '@/utils/cookie';

export async function checkAuthentication(
  chainKey: ChainKey,
): Promise<boolean> {
  try {
    const session = await auth();
    const rawMspAuth = await getCookie(mspAuthCookieKey);

    let token: string | undefined;
    if (rawMspAuth) {
      try {
        const parsed = JSON.parse(rawMspAuth) as MspAuth;

        token = chainKey ? parsed[chainKey] : undefined;
      } catch {
        token = undefined;
      }
    }

    return Boolean(session?.address) && Boolean(token);
  } catch (error) {
    console.error(error);
    return false;
  }
}
