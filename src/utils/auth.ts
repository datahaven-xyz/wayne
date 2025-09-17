'use server';

import { cookies } from 'next/headers';
import type { ChainKey } from '@/config/config.constants';
import { auth } from '@/server/auth';
import { mspAuthCookieKey } from '@/state/mspAuth/mspAuth.constants';

export async function checkAuthentication(
  chainKey?: ChainKey,
): Promise<boolean> {
  try {
    const session = await auth();
    const cookieStore = await cookies();
    const encodedKey = encodeURIComponent(mspAuthCookieKey);
    const rawCookie =
      cookieStore.get(encodedKey)?.value ??
      cookieStore.get(mspAuthCookieKey)?.value;

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ auth.ts:15 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* cookieStore = ');
    console.log(cookieStore);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ auth.ts:15 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* rawCookie = ');
    console.log(rawCookie);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );
    let token: string | undefined;
    if (rawCookie) {
      try {
        const parsed = JSON.parse(rawCookie) as Record<ChainKey, string>;
        token = chainKey ? parsed[chainKey] : Object.values(parsed)[0];
      } catch {
        token = undefined;
      }
    }

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ auth.ts:7 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* session = ');
    console.log(session);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );
    return Boolean(session?.address) && Boolean(token);
  } catch (error) {
    console.error(error);
    return false;
  }
}
