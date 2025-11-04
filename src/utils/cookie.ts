'use server';

import { cookies } from 'next/headers';

export async function getCookie(key: string): Promise<string | undefined> {
  const cookieStore = await cookies();
  const encodedKey = encodeURIComponent(key);
  const rawCookie =
    cookieStore.get(encodedKey)?.value ?? cookieStore.get(key)?.value;

  return rawCookie;
}
