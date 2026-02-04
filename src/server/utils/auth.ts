'use server';

import type { ChainKey } from '@/config/config.constants';
import { getTokenKey, isTokenValid } from '@/state/tokens';
import { getCookie } from '@/utils/cookie';

export async function getMspAuthToken(
  chainKey: ChainKey,
): Promise<ReturnType<typeof isTokenValid>> {
  const token = await getCookie(getTokenKey(chainKey));

  return isTokenValid(token);
}

export async function checkAuthentication(
  chainKey: ChainKey,
): Promise<boolean> {
  try {
    const { isValid } = await getMspAuthToken(chainKey);

    return isValid;
  } catch (error) {
    console.error(error);
    return false;
  }
}
